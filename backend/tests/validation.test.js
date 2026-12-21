const assert = require("node:assert/strict");
const test = require("node:test");
const {
  getTodayDateInputValue,
  normalizeEmail,
  normalizePersonName,
  validateContact,
  validateDateOfBirth,
  validateEmail,
  validateIndianMobile,
  validatePersonName,
  validateRecruitment,
} = require("../lib/validation");

test("normalizes names without removing legitimate Unicode punctuation", () => {
  assert.equal(normalizePersonName("  Élodie   O'Connor  "), "Élodie O'Connor");
  assert.equal(validatePersonName("Mary-Jane", "Name"), "");
  assert.equal(validatePersonName("Mahesh123", "Name").length > 0, true);
  assert.equal(validatePersonName("Rahul@123", "Name").length > 0, true);
});

test("normalizes email and requires a complete, non-placeholder domain", () => {
  assert.equal(normalizeEmail("  INFO@COLLEGE.EDU.IN "), "info@college.edu.in");
  assert.equal(validateEmail("info@college.edu.in"), "");
  for (const value of [
    "test@test",
    "abc@abc",
    "test@gmail",
    "test@",
    "name with spaces@example.org",
    "person@example.com",
  ]) {
    assert.notEqual(validateEmail(value), "");
  }
});

test("validates Indian mobile numbers and optional contact phones", () => {
  assert.equal(validateIndianMobile("9876543210", "Phone"), "");
  for (const value of ["98765", "98765432101", "98765abc10", "1234567890"]) {
    assert.notEqual(validateIndianMobile(value, "Phone"), "");
  }
  assert.equal(validateContact({ name: "Jane Doe", email: "jane@college.edu.in", phone: "", message: "Hello" }).length, 0);
});

test("rejects impossible and future dates of birth using the current India-local date", () => {
  const now = new Date("2026-12-21T19:00:00.000Z");
  const today = getTodayDateInputValue(now);

  assert.equal(today, "2026-12-22");
  assert.equal(validateDateOfBirth("2026-12-22", { today }), "");
  assert.notEqual(validateDateOfBirth("2026-12-23", { today }), "");
  assert.notEqual(validateDateOfBirth("2026-02-30", { today }), "");
});

test("applies the same name, mobile, email, and optional DOB rules to recruitment", () => {
  const applicant = {
    name: "Jane Doe",
    email: "jane@college.edu.in",
    phone: "9876543210",
    dob: "",
    position: "assistant-professor",
    qualification: "M.Sc.",
    declaration: true,
    resume: {
      originalName: "resume.pdf",
      fileName: "upload.pdf",
      filePath: "uploads/upload.pdf",
    },
  };

  assert.deepEqual(validateRecruitment(applicant), []);
  const errors = validateRecruitment({
    ...applicant,
    name: "Jane123",
    phone: "12345",
    email: "jane@example.com",
    dob: "2999-01-01",
  });
  assert.ok(errors.some((error) => error.includes("valid name")));
  assert.ok(errors.some((error) => error.includes("Phone number")));
  assert.ok(errors.some((error) => error.includes("valid email")));
  assert.ok(errors.some((error) => error.includes("future")));
});
