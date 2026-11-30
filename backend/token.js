const crypto = require("node:crypto");
const jwt = require("jsonwebtoken");

const issuer = "fluxopark";
const audience = "fluxopark-api";
let developmentSecret;

function getSecret() {
	if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
	if (process.env.NODE_ENV === "production") {
		throw new Error("JWT_SECRET precisa estar configurada em produção.");
	}
	developmentSecret ||= crypto.randomBytes(32).toString("hex");
	return developmentSecret;
}

function signToken(account, role, claims = {}) {
	return jwt.sign({
		role,
		accountId:String(claims.accountId || account.id),
		parkingIds:Array.isArray(account.parkingIds) ? account.parkingIds : []
	}, getSecret(), {
		algorithm:"HS256",
		audience,
		expiresIn:"8h",
		issuer,
		subject:String(account.id)
	});
}

function verifyToken(token) {
	return jwt.verify(token, getSecret(), {
		algorithms:["HS256"],
		audience,
		issuer
	});
}

module.exports = {audience, getSecret, issuer, signToken, verifyToken};
