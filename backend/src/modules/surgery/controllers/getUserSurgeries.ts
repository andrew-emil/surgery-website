import { Request, Response } from "express";
import { surgeryLogsRepo } from "../../../config/repositories.js";
import { formatService } from "./../../../config/initializeServices.js";

export const getUserSurgeries = async (req: Request, res: Response) => {
	console.log(req.user)
	if (!req.user) throw Error("unauthorized");
	const userId = req.user.id;

	const surgeries = await surgeryLogsRepo.find({
		where: {
			$or: [{ "doctorsTeam.doctorId": userId }, { leadSurgeon: userId }],
		},
		select: [
			"id",
			"surgeryId",
			"doctorsTeam",
			"leadSurgeon",
			"icdCode",
			"slots",
			"cptCode",
			"date",
			"time",
		],
	});

	if (surgeries.length === 0) {
		res.status(400).json({
			message: "No Surgeries was found",
		});
		return;
	}

	const formattedSurgeries = await formatService.formatSurgeries(surgeries);

	res.status(200).json({
		surgeries: formattedSurgeries,
	});
};
