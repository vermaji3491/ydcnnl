const assert = require("node:assert/strict");
const test = require("node:test");
const { dateOnly, normalizeRecruitmentPayload } = require("../routes/contentHelpers");

test("normalizes uploaded recruitment files without local filesystem paths", () => {
	const payload = normalizeRecruitmentPayload(
		{ name: "Jane Doe", email: " JANE@EXAMPLE.COM ", declaration: "true" },
		[
			{ fieldname: "resume", originalName: "resume.pdf", bucket: "applications", storagePath: "recruitments/resume.pdf" },
			{ fieldname: "documents", originalName: "id-card.png", bucket: "applications", storagePath: "recruitments/id-card.png" },
		]
	);

	assert.equal(payload.email, "jane@example.com");
	assert.equal(payload.resume.storagePath, "recruitments/resume.pdf");
	assert.equal(payload.documents[0].originalName, "id-card.png");
	assert.equal(payload.documents[0].filePath, undefined);
});

test("normalizes date values for date inputs", () => {
	assert.equal(dateOnly("2026-09-27T00:00:00.000Z"), "2026-09-27");
	assert.equal(dateOnly(null), "");
});