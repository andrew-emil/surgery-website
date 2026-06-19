import { Repository } from "typeorm";
import { ProcedureType } from "../entity/sql/ProcedureType.js";
import { SURGERY_TYPE } from "../utils/dataTypes.js";

interface CreateProcedureTypeDTO {
	name: string;
	category: SURGERY_TYPE;
}

interface UpdateProcedureTypeDTO {
	name?: string;
	category?: SURGERY_TYPE;
}

export class ProcedureTypeService {
	constructor(private procedureTypeRepo: Repository<ProcedureType>) {}

	async createProcedureType(
		data: CreateProcedureTypeDTO
	) {
		const procedureType = this.procedureTypeRepo.create(data);
		return await this.procedureTypeRepo.save(procedureType);
	}

	async getProcedureTypeById(id: number) {
		const procedureType = await this.procedureTypeRepo.findOne({
			where: {
				id,
			},
		});
		return procedureType || null;
	}

	async getAllProcedureTypes() {
		return await this.procedureTypeRepo.find();
	}

	async updateProcedureType(
		id: number,
		updateData: UpdateProcedureTypeDTO
	) {
		const procedureType = await this.procedureTypeRepo.findOne({
			where: {
				id,
			},
		});
		if (!procedureType) {
			return null;
		}
		const updatedProcedureType = this.procedureTypeRepo.merge(
			procedureType,
			updateData
		);
		return await this.procedureTypeRepo.save(updatedProcedureType);
	}
	async deleteProcedureType(id: number) {
		const result = await this.procedureTypeRepo.delete(id);
		return result.affected !== undefined && result.affected > 0;
	}

	async getProcedureType(id: number){
		const procedureType = await this.procedureTypeRepo.findOneBy({id})
		if(!procedureType)
			throw Error("Procedure Type not found")

		return procedureType
	}
}
