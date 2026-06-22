import { permissionRepo, roleRepo, userRepo } from "../config/repositories.js";
import { USER_STATUS } from "../utils/dataTypes.js";
import { HashFunctions } from "../utils/hashFunction.js";

export async function adminSeeder() {
	let adminRole = await roleRepo.findOne({
		where: {
			name: "Admin",
		},
	});
	if (!adminRole) {
		const permissions = await permissionRepo.find();
		adminRole = roleRepo.create({
			name: "Admin",
			parent: null,
			children: null,
			requirements: null,
			permissions,
		});
		await roleRepo.save(adminRole);
	}
	const isAdminExist = await userRepo.findOneBy({ role: adminRole });

	if (isAdminExist) {
		return;
	}

	const hashFunctions = new HashFunctions();

	const passwordHash = await hashFunctions.bcryptHash("admin.123");

	const adminUser = userRepo.create({
		first_name: "Andrew",
		last_name: "Emil",
		email: "admin@example.com",
		password_hash: passwordHash,
		phone_number: "+201204936350",
		role: adminRole,
		account_status: USER_STATUS.ACTIVE,
	});

	await userRepo.save(adminUser);
}
