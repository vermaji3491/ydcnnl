const personNamePattern =
  /^\p{L}[\p{L}\p{M}]*(?:[ '\u2019-]\p{L}[\p{L}\p{M}]*)*$/u;
const emailLocalPattern = /^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~.-]+$/u;
const domainLabelPattern =
  /^[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?$/u;
const placeholderDomains = new Set([
  "example.com",
  "example.net",
  "example.org",
  "invalid",
  "localhost",
  "test",
]);

function normalizePersonName(value) {
  return String(value ?? "").trim().replace(/\s+/gu, " ");
}

function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

function requiredText(payload, fields) {
  return fields
    .filter((field) => !String(payload[field] ?? "").trim())
    .map((field) => `${field} is required.`);
}

function validatePersonName(value, label) {
  const name = normalizePersonName(value);
  if (!name) return `${label} is required.`;

  const length = Array.from(name).length;
  if (length < 2 || length > 80 || !personNamePattern.test(name)) {
    return "Please enter a valid name. Numbers and special characters are not allowed.";
  }

  return "";
}

function validateIndianMobile(value, label, { required = true } = {}) {
  if (!value) return required ? `${label} is required.` : "";
  return /^[6-9]\d{9}$/.test(String(value))
    ? ""
    : `${label} must be a valid 10-digit Indian mobile number.`;
}

function validateEmail(value, label = "Email") {
  const email = normalizeEmail(value);
  if (!email) return `${label} is required.`;
  if (email.length > 254) return "Please enter a valid email address.";

  const atIndex = email.indexOf("@");
  if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) {
    return "Please enter a valid email address.";
  }

  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  const labels = domain.split(".");
  const topLevelDomain = labels.at(-1) || "";
  const validTopLevelDomain =
    /^[\p{L}]{2,63}$/u.test(topLevelDomain) ||
    /^xn--[a-z0-9-]{2,59}$/i.test(topLevelDomain);
  const isPlaceholderDomain =
    [...placeholderDomains].some(
      (placeholder) => domain === placeholder || domain.endsWith(`.${placeholder}`)
    ) || /\.(?:example\.(?:com|net|org))$/u.test(domain);

  if (
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !emailLocalPattern.test(local) ||
    labels.length < 2 ||
    labels.some((labelPart) => !domainLabelPattern.test(labelPart)) ||
    !validTopLevelDomain ||
    isPlaceholderDomain
  ) {
    return "Please enter a valid email address.";
  }

  return "";
}

function getTodayDateInputValue(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function validateDateOfBirth(value, { required = false, today } = {}) {
  const date = String(value ?? "");
  if (!date) return required ? "Date of birth is required." : "";

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return "Please enter a valid date of birth.";

  const [, year, month, day] = match;
  const parsed = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  if (
    parsed.getUTCFullYear() !== Number(year) ||
    parsed.getUTCMonth() !== Number(month) - 1 ||
    parsed.getUTCDate() !== Number(day)
  ) {
    return "Please enter a valid date of birth.";
  }

  return date > (today || getTodayDateInputValue())
    ? "Date of birth cannot be in the future."
    : "";
}

function validateAdmission(payload) {
  const errors = requiredText(payload, [
    "gender",
    "category",
    "state",
    "city",
    "address",
    "course",
    "academicYear",
    "lastQualification",
  ]);

  errors.push(
    validatePersonName(payload.studentName, "Student name"),
    validatePersonName(payload.fatherName, "Father's name"),
    validatePersonName(payload.motherName, "Mother's name"),
    validateDateOfBirth(payload.dob, { required: true }),
    validateIndianMobile(payload.mobile, "Mobile number"),
    validateEmail(payload.email)
  );

  if (payload.gender && !["Male", "Female", "Other"].includes(payload.gender)) {
    errors.push("Please select a valid gender.");
  }
  if (payload.category && !["General", "SC", "ST", "OBC", "Other"].includes(payload.category)) {
    errors.push("Please select a valid category.");
  }

  const passingYear = Number(payload.passingYear);
  if (!Number.isInteger(passingYear) || passingYear < 2000 || passingYear > 2100) {
    errors.push("Passing year must be between 2000 and 2100.");
  }
  if (payload.declaration !== true) errors.push("Declaration must be accepted.");

  return errors.filter(Boolean);
}

function validateContact(payload) {
  const errors = [
    validatePersonName(payload.name, "Name"),
    validateEmail(payload.email),
    validateIndianMobile(payload.phone, "Phone number", { required: false }),
    ...requiredText(payload, ["message"]),
  ];

  return errors.filter(Boolean);
}

function validateRecruitment(payload) {
  const errors = requiredText(payload, ["position", "qualification"]);

  errors.push(
    validatePersonName(payload.name, "Applicant name"),
    validateEmail(payload.email),
    validateIndianMobile(payload.phone, "Phone number"),
    validateDateOfBirth(payload.dob)
  );

  if (payload.declaration !== true) errors.push("Declaration must be accepted.");
  if (!payload.resume?.originalName || !payload.resume?.fileName || !payload.resume?.filePath) {
    errors.push("A resume file is required.");
  }

  return errors.filter(Boolean);
}

module.exports = {
  getTodayDateInputValue,
  normalizeEmail,
  normalizePersonName,
  validateAdmission,
  validateContact,
  validateDateOfBirth,
  validateEmail,
  validateIndianMobile,
  validatePersonName,
  validateRecruitment,
};
