import { Request, Response } from "express";
import { roleRepo } from "../../../config/repositories.js";
import { Not } from "typeorm";
import { formatService } from "../../../config/initializeServices.js";

export const getAllRoles = async (req: Request, res: Response) => {
	const roles = await roleRepo.find({
		where: { name: Not("Admin") },
		relations: {
			parent: true,
			permissions: true,
			requirements: {
				procedure: true,
			},
		},
		select: {
			id: true,
			name: true,
			permissions: true,
			parent: {
				id: true,
				name: true,
			},
			requirements: {
				id: true,
				requiredCount: true,
				procedure: {
					id: true,
					name: true,
					category: true,
				},
			},
		},
		order: {
			id: "ASC",
		},
	});

	if (roles.length === 0) {
		res.status(200).json({ success: true, roles: [] });
		return;
	}
	const formattedRoles = formatService.formatRoles(roles);

	res.status(200).json({
		roles: formattedRoles,
	});
};
