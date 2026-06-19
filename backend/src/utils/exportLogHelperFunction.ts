import { Response } from "express";
import { roleRepo, userRepo } from "../config/repositories.js";
import { SurgeryLog } from "../entity/mongodb/SurgeryLog.js";
import PDFDocument from "pdfkit";
import ExcelJS from "exceljs";

export const transformLog = async (
	log: SurgeryLog,
	posts: any[]
): Promise<any> => {
	const post = posts.find((p) => p.surgeryId === log.surgeryId) || {};

	const leadSurgeon = await userRepo.findOne({
		where: { id: log.leadSurgeon },
		select: { first_name: true, last_name: true },
	});

	const team = await Promise.all(log.doctorsTeam.map(buildDoctorInfo));
	const patientId = safeField(log.patient_details.patient_id);
	return {
		surgeryId: log.surgeryId,
		leadSurgeon: `Dr. ${safeField(leadSurgeon.first_name)} ${safeField(
			leadSurgeon.last_name
		)}`,
		team,
		date: log.date !== null ? log.date.toString().split(" 00:")[0] : " - ",
		time: safeField(log.time),
		cptCode: safeField(log.cptCode),
		icdCode: safeField(log.icdCode),
		patient_details: {
			id: patientId.toString(),
			BMI: safeField(log.patient_details.bmi),
			comorbidity: safeField(log.patient_details.comorbidity),
			diagonsis: safeField(log.patient_details.diagnosis),
		},
		postSurgery: {
			surgicalTime: post.surgicalTimeMinutes
				? `${safeField(post.surgicalTimeMinutes)} min.`
				: "",
			outcome: safeField(post.outcome),
			complications: safeField(post.complications),
			dischargeStatus: safeField(post.dischargeStatus),
			discharedAt: safeField(post.dischargedAt),
			caseNotes: safeField(post.caseNotes),
		},
	};
};

const safeField = (value: any) =>
	value == null || value == "" ? " - " : value;

const buildDoctorInfo = async (doctor: any) => {
	const [doctorUser, roleData] = await Promise.all([
		userRepo.findOne({
			where: { id: doctor.doctorId },
			select: { first_name: true, last_name: true },
		}),
		roleRepo.findOne({
			where: { id: doctor.roleId },
			select: { name: true },
		}),
	]);
	
	return {
		doctor: `Dr. ${safeField(
			doctorUser?.first_name ? doctorUser.first_name : null
		)} ${safeField(doctorUser?.last_name ? doctorUser.last_name : null)}`,
		role: safeField(roleData?.name),
		notes: safeField(doctor?.notes),
	};
};

export const pdfFormat = (res: Response, data: any[]): PDFKit.PDFDocument => {
	const doc = new PDFDocument({ size: "A4", margin: 40 });

	doc.pipe(res);

	// Header
	doc
		.fillColor("#2C3E50")
		.fontSize(24)
		.font("Helvetica-Bold")
		.text("Surgical Logs Report", { align: "center" })
		.moveDown(0.5);

	doc
		.fontSize(10)
		.fillColor("#7F8C8D")
		.text(`Generated on: ${new Date().toLocaleString()}`, { align: "center" })
		.moveDown(2);

	data.forEach((item, index) => {
		// Ensure enough space for a new card
		if (doc.y > doc.page.height - 250) {
			doc.addPage();
		}

		const cardY = doc.y;

		// Card Header Background
		doc
			.rect(doc.page.margins.left, cardY, doc.page.width - doc.page.margins.left - doc.page.margins.right, 30)
			.fillAndStroke("#34495E", "#2C3E50");

		// Card Header Text
		doc
			.fillColor("#FFFFFF")
			.fontSize(12)
			.font("Helvetica-Bold")
			.text(
				`Surgery ID: ${item.surgeryId}   |   Lead Surgeon: ${item.leadSurgeon}`,
				doc.page.margins.left + 15,
				cardY + 9
			);

		doc.y = cardY + 45;

		const leftColumnX = doc.page.margins.left + 15;
		const rightColumnX = doc.page.width / 2 + 10;
		const row1Y = doc.y;

		// --- Left Column: Schedule & Coding ---
		doc.fillColor("#2980B9").fontSize(11).font("Helvetica-Bold").text("Schedule & Coding", leftColumnX, row1Y);
		doc.font("Helvetica").fillColor("#2C3E50").fontSize(10);
		doc.text(`Date:`, leftColumnX, row1Y + 20).font("Helvetica-Bold").text(`${item.date}`, leftColumnX + 80, row1Y + 20);
		doc.font("Helvetica").text(`Time:`, leftColumnX, row1Y + 35).font("Helvetica-Bold").text(`${item.time}`, leftColumnX + 80, row1Y + 35);
		doc.font("Helvetica").text(`CPT Code:`, leftColumnX, row1Y + 50).font("Helvetica-Bold").text(`${item.cptCode}`, leftColumnX + 80, row1Y + 50);
		doc.font("Helvetica").text(`ICD Code:`, leftColumnX, row1Y + 65).font("Helvetica-Bold").text(`${item.icdCode}`, leftColumnX + 80, row1Y + 65);

		// --- Right Column: Patient Information ---
		doc.fillColor("#2980B9").fontSize(11).font("Helvetica-Bold").text("Patient Details", rightColumnX, row1Y);
		doc.font("Helvetica").fillColor("#2C3E50").fontSize(10);
		doc.text(`Patient ID:`, rightColumnX, row1Y + 20).font("Helvetica-Bold").text(`${item.patient_details.id}`, rightColumnX + 80, row1Y + 20);
		doc.font("Helvetica").text(`BMI:`, rightColumnX, row1Y + 35).font("Helvetica-Bold").text(`${item.patient_details.BMI}`, rightColumnX + 80, row1Y + 35);
		doc.font("Helvetica").text(`Comorbidity:`, rightColumnX, row1Y + 50).font("Helvetica-Bold").text(`${item.patient_details.comorbidity}`, rightColumnX + 80, row1Y + 50);
		doc.font("Helvetica").text(`Diagnosis:`, rightColumnX, row1Y + 65).font("Helvetica-Bold").text(`${item.patient_details.diagonsis}`, rightColumnX + 80, row1Y + 65);

		const row2Y = doc.y + 25;

		// --- Left Column: Post-Operative ---
		doc.fillColor("#2980B9").fontSize(11).font("Helvetica-Bold").text("Post-Operative Status", leftColumnX, row2Y);
		doc.font("Helvetica").fillColor("#2C3E50").fontSize(10);
		doc.text(`Surgical Time:`, leftColumnX, row2Y + 20).font("Helvetica-Bold").text(`${item.postSurgery.surgicalTime}`, leftColumnX + 80, row2Y + 20);
		doc.font("Helvetica").text(`Outcome:`, leftColumnX, row2Y + 35).font("Helvetica-Bold").text(`${item.postSurgery.outcome}`, leftColumnX + 80, row2Y + 35);
		doc.font("Helvetica").text(`Discharge:`, leftColumnX, row2Y + 50).font("Helvetica-Bold").text(`${item.postSurgery.dischargeStatus}`, leftColumnX + 80, row2Y + 50);
		doc.font("Helvetica").text(`Case Notes:`, leftColumnX, row2Y + 65).font("Helvetica-Bold").text(`${item.postSurgery.caseNotes}`, leftColumnX + 80, row2Y + 65, { width: 180 });

		// --- Right Column: Surgical Team ---
		doc.fillColor("#2980B9").fontSize(11).font("Helvetica-Bold").text("Surgical Team", rightColumnX, row2Y);
		doc.font("Helvetica").fillColor("#2C3E50").fontSize(10);
		
		let teamY = row2Y + 20;
		item.team.forEach((member: any) => {
			doc.font("Helvetica-Bold").text(`• ${member.doctor}`, rightColumnX, teamY);
			doc.font("Helvetica").fillColor("#7F8C8D").text(`${member.role}`, rightColumnX + 15, teamY + 12);
			doc.fillColor("#2C3E50");
			teamY += 25;
		});

		// Move Y cursor below the tallest column
		doc.y = Math.max(doc.y, teamY) + 20;

		// Separator
		if (index !== data.length - 1) {
			doc
				.moveTo(doc.page.margins.left, doc.y)
				.lineTo(doc.page.width - doc.page.margins.right, doc.y)
				.dash(3, { space: 4 })
				.stroke("#BDC3C7")
				.undash();
			doc.moveDown(1.5);
		}
	});

	return doc;
};

export const excelFormat = async (
	res: Response,
	data: any[]
): Promise<void> => {
	const workbook = new ExcelJS.Workbook();
	const worksheet = workbook.addWorksheet("Surgery Logs Report", {
		views: [{ state: "frozen", xSplit: 0, ySplit: 1 }]
	});

	// Define worksheet columns
	worksheet.columns = [
		{ header: "Surgery ID", key: "surgeryId", width: 15 },
		{ header: "Lead Surgeon", key: "leadSurgeon", width: 25 },
		{ header: "Date", key: "date", width: 15 },
		{ header: "Time", key: "time", width: 12 },
		{ header: "CPT Code", key: "cptCode", width: 15 },
		{ header: "ICD Code", key: "icdCode", width: 15 },
		{ header: "Team", key: "team", width: 45 },
		{ header: "Patient ID", key: "patientId", width: 20 },
		{ header: "BMI", key: "BMI", width: 10 },
		{ header: "Comorbidity", key: "comorbidity", width: 25 },
		{ header: "Diagnosis", key: "diagonsis", width: 25 },
		{ header: "Surgical Time", key: "surgicalTime", width: 15 },
		{ header: "Outcome", key: "outcome", width: 20 },
		{ header: "Complications", key: "complications", width: 25 },
		{ header: "Discharge Status", key: "dischargeStatus", width: 20 },
		{ header: "Case Notes", key: "caseNotes", width: 35 },
	];

	// Style Header Row
	const headerRow = worksheet.getRow(1);
	headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 12 };
	headerRow.alignment = { vertical: "middle", horizontal: "center" };
	headerRow.height = 25;
	headerRow.eachCell((cell) => {
		cell.fill = {
			type: "pattern",
			pattern: "solid",
			fgColor: { argb: "FF2C3E50" }, // Dark Blue/Grey
		};
		cell.border = {
			top: { style: "thin", color: { argb: "FFBDC3C7" } },
			left: { style: "thin", color: { argb: "FFBDC3C7" } },
			bottom: { style: "thin", color: { argb: "FFBDC3C7" } },
			right: { style: "thin", color: { argb: "FFBDC3C7" } },
		};
	});

	// Add Data Rows
	data.forEach((item, index) => {
		const row = worksheet.addRow({
			surgeryId: item.surgeryId,
			leadSurgeon: item.leadSurgeon,
			date: item.date,
			time: item.time,
			cptCode: item.cptCode,
			icdCode: item.icdCode,
			team: item.team.map((doc: any) => `${doc.doctor} (${doc.role})`).join("\n"),
			patientId: item.patient_details.id,
			BMI: item.patient_details.BMI,
			comorbidity: item.patient_details.comorbidity,
			diagonsis: item.patient_details.diagonsis,
			surgicalTime: item.postSurgery.surgicalTime,
			outcome: item.postSurgery.outcome,
			complications: item.postSurgery.complications,
			dischargeStatus: item.postSurgery.dischargeStatus,
			caseNotes: item.postSurgery.caseNotes,
		});

		row.alignment = { vertical: "middle", wrapText: true };
		
		// Alternate Row Colors & Borders
		row.eachCell((cell) => {
			cell.border = {
				top: { style: "thin", color: { argb: "FFECF0F1" } },
				left: { style: "thin", color: { argb: "FFECF0F1" } },
				bottom: { style: "thin", color: { argb: "FFECF0F1" } },
				right: { style: "thin", color: { argb: "FFECF0F1" } },
			};
			if (index % 2 !== 0) {
				cell.fill = {
					type: "pattern",
					pattern: "solid",
					fgColor: { argb: "FFF9F9F9" },
				};
			}
		});
	});

	// Write Excel workbook
	res.setHeader(
		"Content-Type",
		"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
	);
	res.setHeader("Content-Disposition", "attachment; filename=Surgery_Logs_Report.xlsx");
	await workbook.xlsx.write(res);
	res.end();
};
