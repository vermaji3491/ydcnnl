const requiredFields = [
  "studentName",
  "fatherName",
  "motherName",
  "dob",
  "gender",
  "category",
  "mobile",
  "email",
  "state",
  "city",
  "address",
  "course",
  "academicYear",
  "lastQualification",
];

function normalizeAdmission(body, document) {
  return {
    ...body,
    email: String(body.email || "").trim().toLowerCase(),
    passingYear: Number(body.passingYear),
    declaration: ["true", "1", true].includes(body.declaration),
    document: document || null,
  };
}

function validateAdmission(admission) {
  const errors = requiredFields
    .filter((field) => !String(admission[field] || "").trim())
    .map((field) => `${field} is required.`);
  if (!/^[0-9]{10}$/.test(admission.mobile)) errors.push("Mobile number must contain exactly 10 digits.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(admission.email)) errors.push("Please enter a valid email address.");
  if (!Number.isInteger(admission.passingYear) || admission.passingYear < 2000 || admission.passingYear > 2100) {
    errors.push("Please enter a valid passing year.");
  }
  if (!admission.declaration) errors.push("Declaration must be accepted.");
  if (!["Male", "Female", "Other"].includes(admission.gender)) errors.push("Please select a valid gender.");
  if (!["General", "SC", "ST", "OBC", "Other"].includes(admission.category)) {
    errors.push("Please select a valid category.");
  }
  return errors;
}

module.exports = { normalizeAdmission, validateAdmission };
