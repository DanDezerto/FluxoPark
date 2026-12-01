const crypto = require("node:crypto");
const bcrypt = require("bcryptjs");

const bcryptPattern = /^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/;
const legacySha256Pattern = /^[a-f\d]{64}$/i;

function sha256(value) {
	return crypto.createHash("sha256").update(String(value), "utf8").digest("hex");
}

function isLegacyPasswordDigest(digest) {
	return typeof digest === "string" && legacySha256Pattern.test(digest);
}

async function hashPassword(password) {
	// Pre-hashing keeps bcrypt's 72-byte input limit from truncating passwords.
	return bcrypt.hash(sha256(password), 10);
}

async function hashLegacyPasswordDigest(digest) {
	if (!isLegacyPasswordDigest(digest)) throw new TypeError("Hash legado de senha inválido.");
	// Wrapping the legacy SHA-256 digest preserves login without recovering the original password.
	return bcrypt.hash(digest.toLowerCase(), 10);
}

async function verifyPassword(password, digest) {
	if (isLegacyPasswordDigest(digest)) {
		const actual = Buffer.from(sha256(password), "hex");
		const expected = Buffer.from(digest, "hex");
		return crypto.timingSafeEqual(actual, expected);
	}
	if (typeof digest !== "string" || !bcryptPattern.test(digest)) return false;
	return bcrypt.compare(sha256(password), digest);
}

module.exports = {hashPassword, hashLegacyPasswordDigest, isLegacyPasswordDigest, verifyPassword};
