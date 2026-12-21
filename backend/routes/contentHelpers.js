const { normalizeEmail, normalizePersonName } = require("../lib/validation");

function dateOnly(value) {
	return value ? new Date(value).toISOString().slice(0, 10) : "";
}

function normalizeRecruitmentPayload(payload = {}, files = []) {
	const textFields = [
		"name",
		"email",
		"phone",
		"dob",
		"gender",
		"position",
		"department",
		"qualification",
		"specialization",
		"experience",
		"organization",
		"address",
		"coverLetter",
	];

	const normalized = { ...payload };

	textFields.forEach((field) => {
		const value = normalized[field];
		if (value === undefined || value === null) {
			return;
		}

		const stringValue = String(value).trim();
		normalized[field] =
			field === "email"
				? normalizeEmail(stringValue)
				: field === "name"
					? normalizePersonName(stringValue)
					: stringValue;
	});

	normalized.declaration =
		normalized.declaration === true || normalized.declaration === "true" || normalized.declaration === "1";

	const uploadedFiles = Array.isArray(files) ? files.filter(Boolean) : [];
	const resumeFile = uploadedFiles.find((file) => file.fieldname === "resume")
		|| uploadedFiles.find((file) => (file.originalName || "").toLowerCase().includes("resume"))
		|| uploadedFiles[0]
		|| null;

	normalized.resume = resumeFile || undefined;
	normalized.documents = uploadedFiles.filter((file) => file !== resumeFile);

	return normalized;
}

module.exports = { dateOnly, normalizeRecruitmentPayload };