require("dotenv").config({path:require("node:path").join(__dirname, "..", ".env")});

const {PrismaClient} = require("@prisma/client");
const {hashLegacyPasswordDigest, isLegacyPasswordDigest} = require("../passwords");

const bcryptPattern = /^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/;

async function main() {
	if (!process.env.DATABASE_URL) throw new Error("Defina DATABASE_URL antes de migrar o banco PostgreSQL.");
	const prisma = new PrismaClient();
	try {
		await prisma.$connect();
		const [accounts, drivers, administrators, partnerRequests, memberships] = await Promise.all([
			prisma.account.findMany({select:{id:true,passwordDigest:true}}),
			prisma.driverProfile.findMany({select:{accountId:true,passwordDigest:true}}),
			prisma.adminProfile.findMany({select:{accountId:true,passwordDigest:true}}),
			prisma.partnerRequest.findMany({select:{id:true,passwordDigest:true}}),
			prisma.companyMembership.findMany({select:{id:true,legacyData:true}})
		]);
		const entries = [
			...accounts.map(record => ({model:"account",id:record.id,value:record.passwordDigest,update:hash => prisma.account.update({where:{id:record.id},data:{passwordDigest:hash}})})),
			...drivers.filter(record => record.passwordDigest).map(record => ({model:"driverProfile",id:record.accountId,value:record.passwordDigest,update:hash => prisma.driverProfile.update({where:{accountId:record.accountId},data:{passwordDigest:hash}})})),
			...administrators.filter(record => record.passwordDigest).map(record => ({model:"adminProfile",id:record.accountId,value:record.passwordDigest,update:hash => prisma.adminProfile.update({where:{accountId:record.accountId},data:{passwordDigest:hash}})})),
			...partnerRequests.map(record => ({model:"partnerRequest",id:record.id,value:record.passwordDigest,update:hash => prisma.partnerRequest.update({where:{id:record.id},data:{passwordDigest:hash}})})),
			...memberships.filter(record => typeof record.legacyData?.passwordDigest === "string").map(record => ({
				model:"companyMembership",
				id:record.id,
				value:record.legacyData.passwordDigest,
				update:hash => prisma.companyMembership.update({
					where:{id:record.id},
					data:{legacyData:{...record.legacyData,passwordDigest:hash,passwordDigestVersion:"bcrypt-sha256"}}
				})
			}))
		];

		for (const entry of entries) {
			if (!isLegacyPasswordDigest(entry.value) && !bcryptPattern.test(entry.value)) {
				throw new Error(`Formato inesperado em ${entry.model}/${entry.id}; nenhum hash foi alterado.`);
			}
		}

		const updates = [];
		for (const entry of entries) {
			if (!isLegacyPasswordDigest(entry.value)) continue;
			updates.push(entry.update(await hashLegacyPasswordDigest(entry.value)));
		}
		if (updates.length) await prisma.$transaction(updates);
		console.log(`Hashes migrados para bcrypt-SHA256 (custo 10): ${updates.length}.`);
	} finally {
		await prisma.$disconnect();
	}
}

main().catch(error => {
	console.error("Falha ao migrar hashes do PostgreSQL.", error);
	process.exitCode = 1;
});
