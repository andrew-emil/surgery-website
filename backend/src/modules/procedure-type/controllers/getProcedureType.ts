import { Request, Response } from "express";
import { procedureTypeService } from "../../../config/initializeServices.js";

export async function getProcedureType(req: Request, res: Response) {
	const id = parseInt(req.params.id);
	if (isNaN(id)) {
		throw Error("Invalid ID format");
	}

	const procedureType = await procedureTypeService.getProcedureType(id);

	res.json(200).json(procedureType);
}
