import assert from "node:assert/strict";
import test from "node:test";
import {
  getTodayDateInputValue,
  validateDateOfBirth,
  validateEmail,
  validateIndianMobile,
  validatePersonName,
  validateContactForm,
  validateRecruitmentForm,
} from "./formValidation.js";

test("accepts Unicode names and legitimate apostrophes and hyphens", () => {
  for (const value of ["Mahesh Verma", "Mary-Jane", "O'Connor", "Élodie D'Arcy"]) {
    assert.equal(validatePersonName(value), "");
  }
});

test("rejects empty, numeric, special-character, and oversized names", () => {
  for (const value of ["", "123456", "Mahesh123", "Rahul@123", "A".repeat(81)]) {
    assert.notEqual(validatePersonName(value), "");
  }
});

test("accepts only 10-digit Indian mobile numbers beginning from 6 to 9", () => {
  for (const value of ["9876543210", "8765432109"]) {
    assert.equal(validateIndianMobile(value), "");
  }
  for (const value of ["98765", "98765432101", "98765abc10", "1234567890"]) {
    assert.notEqual(validateIndianMobile(value), "");
  }
});

test("requires a complete non-placeholder email domain", () => {
  for (const value of [
    "mahesh@gmail.com",
    "student@yahoo.com",
    "info@college.edu.in",
    "international@college.xn--p1ai",
  ]) {
    assert.equal(validateEmail(value), "");
  }
  for (const value of [
    "test@test",
    "abc@abc",
    "test@gmail",
    "test@",
    "mahesh gmail.com",
    "person@example.com",
  ]) {
    assert.notEqual(validateEmail(value), "");
  }
});

test("uses today's India-local date and rejects future or impossible birth dates", () => {
  const now = new Date("2026-12-21T19:00:00.000Z");
  const today = getTodayDateInputValue(now);

  assert.equal(today, "2026-12-22");
  assert.equal(validateDateOfBirth("2026-12-22", { today }), "");
  assert.notEqual(validateDateOfBirth("2026-12-23", { today }), "");
  assert.notEqual(validateDateOfBirth("2026-02-30", { today }), "");
});

test("allows an omitted contact phone but rejects a supplied invalid one", () => {
  const contact = {
    name: "Jane Doe",
    email: "jane@college.edu.in",
    message: "Please contact me about admission.",
  };

  assert.deepEqual(validateContactForm(contact), {});
  assert.ok(validateContactForm({ ...contact, phone: "12345" }).phone);
  assert.deepEqual(
    validateContactForm({ ...contact, phone: "9876543210" }),
    {}
  );
});

test("requires a recruitment resume and declaration and validates an optional DOB", () => {
  const applicant = {
    name: "Jane Doe",
    email: "jane@college.edu.in",
    phone: "9876543210",
    dob: "",
    position: "assistant-professor",
    qualification: "M.Sc.",
  };

  assert.ok(validateRecruitmentForm(applicant).resume);
  assert.ok(validateRecruitmentForm(applicant).declaration);
  assert.deepEqual(
    validateRecruitmentForm(applicant, { hasResume: true, declaration: true }),
    {}
  );
  assert.ok(
    validateRecruitmentForm(
      { ...applicant, dob: "2999-01-01" },
      { hasResume: true, declaration: true }
    ).dob
  );
});
