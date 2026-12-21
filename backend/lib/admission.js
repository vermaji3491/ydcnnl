const { normalizeEmail, normalizePersonName, validateAdmission } = require("./validation");

function normalizeAdmission(body, document) {
  return {
    ...body,
    studentName: normalizePersonName(body.studentName),
    fatherName: normalizePersonName(body.fatherName),
    motherName: normalizePersonName(body.motherName),
    email: normalizeEmail(body.email),
    passingYear: Number(body.passingYear),
    declaration: ["true", "1", true].includes(body.declaration),
    document: document || null,
  };
}

module.exports = { normalizeAdmission, validateAdmission };
