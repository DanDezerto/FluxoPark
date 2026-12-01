const fs = require("node:fs");
const path = require("node:path");
const {hashLegacyPasswordDigest, isLegacyPasswordDigest} = require("../passwords");

async function main() {
	const databaseFile = process.env.DB_FILE
		? path.resolve(process.env.DB_FILE)
		: path.join(__dirname, "..", "db.json");
	const database = JSON.parse(fs.readFileSync(databaseFile, "utf8"));
	let migrated = 0;

	async function migrate(value) {
		if (Array.isArray(value)) {
			for (const item of value) await migrate(item);
			return;
		}
		if (!value || typeof value !== "object") return;
		for (const [key, nestedValue] of Object.entries(value)) {
			if (key === "passwordDigest") {
				if (isLegacyPasswordDigest(nestedValue)) {
					value[key] = await hashLegacyPasswordDigest(nestedValue);
					value.passwordDigestVersion = "bcrypt-sha256";
					migrated += 1;
				} else if (typeof nestedValue !== "string" || !/^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/.test(nestedValue)) {
					throw new Error(`Formato inesperado em ${databaseFile}; nenhuma alteração foi gravada.`);
				}
			} else {
				await migrate(nestedValue);
			}
		}
	}

	await migrate(database);
	if (migrated === 0) {
		console.log(`Nenhum hash legado para migrar em ${databaseFile}.`);
		return;
	}

	const stat = fs.statSync(databaseFile);
	const temporaryFile = `${databaseFile}.${process.pid}.tmp`;
	try {
		fs.writeFileSync(temporaryFile, `${JSON.stringify(database, null, 2)}\n`, {encoding:"utf8", mode:stat.mode});
		fs.renameSync(temporaryFile, databaseFile);
	} catch (error) {
		if (fs.existsSync(temporaryFile)) fs.unlinkSync(temporaryFile);
		throw error;
	}
	console.log(`Hashes migrados para bcrypt (custo 10): ${migrated}.`);
}

main().catch(error => {
	console.error("Falha ao migrar hashes de senha.", error);
	process.exitCode = 1;
});
