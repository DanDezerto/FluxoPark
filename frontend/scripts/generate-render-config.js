const fs = require("node:fs");
const path = require("node:path");

const apiKey = process.env.GOOGLE_MAPS_API_KEY?.trim();
if (!apiKey) {
	throw new Error("Defina GOOGLE_MAPS_API_KEY no ambiente de build do Render.");
}
if (!/^AIza[0-9A-Za-z_-]{35}$/.test(apiKey)) {
	throw new Error("GOOGLE_MAPS_API_KEY não tem o formato esperado para uma chave do Google Maps Platform.");
}

const configPath = path.join(__dirname, "..", "public", "config.local.js");
const config = {
	googleMapsApiKey: apiKey,
	googleMapsPartnerPlaceIds: []
};

fs.writeFileSync(configPath, `window.FLUXOPARK_CONFIG = ${JSON.stringify(config)};\n`, "utf8");
console.log("Configuração pública do Google Maps gerada para o build.");
