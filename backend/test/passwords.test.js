const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const {hashPassword, hashLegacyPasswordDigest, isLegacyPasswordDigest, verifyPassword} = require("../passwords");

test("hash de senha usa bcrypt com custo 10 e mantém 60 caracteres", async () => {
	const digest = await hashPassword("senha-de-teste");
	const secondDigest = await hashPassword("senha-de-teste");
	assert.match(digest, /^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/);
	assert.equal(digest.length, 60);
	assert.notEqual(digest,secondDigest);
	assert.equal(await verifyPassword("senha-de-teste", digest), true);
	assert.equal(await verifyPassword("senha-incorreta", digest), false);
});

test("hash SHA-256 legado continua autenticável e pode ser migrado", async () => {
	const legacyDigest = crypto.createHash("sha256").update("senha-legada").digest("hex");
	assert.equal(isLegacyPasswordDigest(legacyDigest), true);
	assert.equal(await verifyPassword("senha-legada", legacyDigest), true);
	assert.equal(await verifyPassword("senha-errada", legacyDigest), false);

	const migratedDigest = await hashLegacyPasswordDigest(legacyDigest);
	assert.match(migratedDigest, /^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/);
	assert.equal(await verifyPassword("senha-legada", migratedDigest), true);
	assert.equal(await verifyPassword("senha-errada", migratedDigest), false);
	assert.equal(await verifyPassword(legacyDigest, migratedDigest), false);
});
