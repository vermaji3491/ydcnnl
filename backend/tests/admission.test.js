const assert = require("node:assert/strict");
const test = require("node:test");
const { normalizeAdmission, validateAdmission } = require("../lib/admission");

const validAdmission = {
  studentName: "Test Student",
  fatherName: "Test Father",
  motherName: "Test Mother",
  dob: "2005-01-15",
  gender: "Other",
  category: "General",
  mobile: "9876543210",
  email: " STUDENT@college.edu.in ",
  state: "Haryana",
  city: "Narnaul",
  address: "College Road",
  course: "B.Sc",
  academicYear: "2026-27",
  lastQualification: "12th Pass",
  passingYear: "2025",
  declaration: "true",
};

test("normalizes admission input and accepts valid submissions", () => {
  const admission = normalizeAdmission(validAdmission, null);
  assert.equal(admission.email, "student@college.edu.in");
  assert.equal(admission.passingYear, 2025);
  assert.equal(admission.declaration, true);
  assert.deepEqual(validateAdmission(admission), []);
});

test("rejects invalid contact data and unaccepted declarations", () => {
  const admission = normalizeAdmission(
    { ...validAdmission, mobile: "123", email: "not-an-email", declaration: "false" },
    null
  );
  assert.equal(admission.declaration, false);
  const errors = validateAdmission(admission);
  assert.ok(errors.some((error) => error.includes("Mobile number")));
  assert.ok(errors.some((error) => error.includes("valid email")));
  assert.ok(errors.some((error) => error.includes("Declaration")));
});
