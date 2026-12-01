export const PIX_KEY_TYPES = [
	{value:"cnpj", label:"CNPJ"},
	{value:"cpf", label:"CPF"},
	{value:"email", label:"E-mail"},
	{value:"phone", label:"Celular"},
	{value:"random", label:"Chave aleatória"}
];

export function normalizePixKey(type, value) {
	const key = String(value || "").trim();
	if (type === "cnpj" || type === "cpf") return key.replace(/\D/g, "");
	if (type === "email") return key.toLowerCase();
	if (type === "phone") {
		const digits = key.replace(/\D/g, "");
		if (!digits) return "";
		return `+${digits.startsWith("55") ? digits : `55${digits}`}`;
	}
	return key.toLowerCase();
}

function hasValidCpfCheckDigits(value) {
	if (!/^\d{11}$/.test(value) || /^(\d)\1{10}$/.test(value)) return false;
	const digits = [...value].map(Number);
	for (let length = 9; length <= 10; length += 1) {
		const sum = digits.slice(0, length).reduce((total, digit, index) => total + digit * (length + 1 - index), 0);
		const checkDigit = (sum * 10) % 11 % 10;
		if (digits[length] !== checkDigit) return false;
	}
	return true;
}

function hasValidCnpjCheckDigits(value) {
	if (!/^\d{14}$/.test(value) || /^(\d)\1{13}$/.test(value)) return false;
	const digits = [...value].map(Number);
	const weights = [[5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]];
	for (let index = 0; index < weights.length; index += 1) {
		const sum = weights[index].reduce((total, weight, digitIndex) => total + digits[digitIndex] * weight, 0);
		const remainder = sum % 11;
		if (digits[12 + index] !== (remainder < 2 ? 0 : 11 - remainder)) return false;
	}
	return true;
}

export function isValidPixKey(type, value) {
	const key = normalizePixKey(type, value);
	if (type === "cnpj") return hasValidCnpjCheckDigits(key);
	if (type === "cpf") return hasValidCpfCheckDigits(key);
	if (type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key);
	if (type === "phone") return /^\+55[1-9]\d\d{8,9}$/.test(key);
	if (type === "random") return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(key);
	return false;
}
