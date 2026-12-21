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

export function normalizePersonName(value) {
  return String(value ?? "").trim().replace(/\s+/gu, " ");
}

export function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

export function validateRequired(value, label = "This field") {
  return String(value ?? "").trim() ? "" : `${label} is required.`;
}

export function validatePersonName(value, { required = true, label = "Name" } = {}) {
  const name = normalizePersonName(value);
  if (!name) {
    return required ? `${label} is required.` : "";
  }

  const length = Array.from(name).length;
  if (length < 2 || length > 80 || !personNamePattern.test(name)) {
    return "Please enter a valid name. Numbers and special characters are not allowed.";
  }

  return "";
}

export function validateIndianMobile(value, { required = true, label = "Mobile number" } = {}) {
  const mobile = String(value ?? "");
  if (!mobile) {
    return required ? `${label} is required.` : "";
  }

  return /^[6-9]\d{9}$/.test(mobile)
    ? ""
    : `${label} must be a valid 10-digit Indian mobile number.`;
}

export function validateEmail(value, { required = true, label = "Email" } = {}) {
  const email = normalizeEmail(value);
  if (!email) {
    return required ? `${label} is required.` : "";
  }
  if (email.length > 254) {
    return "Please enter a valid email address.";
  }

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
    labels.some((label) => !domainLabelPattern.test(label)) ||
    !validTopLevelDomain ||
    isPlaceholderDomain
  ) {
    return "Please enter a valid email address.";
  }

  return "";
}

export function getTodayDateInputValue(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function validateDateOfBirth(value, { required = false, today } = {}) {
  const date = String(value ?? "");
  if (!date) {
    return required ? "Date of birth is required." : "";
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) {
    return "Please enter a valid date of birth.";
  }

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

export function validateAdmissionField(field, value) {
  if (["studentName", "fatherName", "motherName"].includes(field)) {
    const labels = {
      studentName: "Student name",
      fatherName: "Father's name",
      motherName: "Mother's name",
    };
    return validatePersonName(value, { label: labels[field] });
  }
  if (field === "dob") return validateDateOfBirth(value, { required: true });
  if (field === "mobile") return validateIndianMobile(value);
  if (field === "email") return validateEmail(value);
  if (field === "gender") {
    return ["Male", "Female", "Other"].includes(value)
      ? ""
      : "Please select a gender.";
  }
  if (field === "category") {
    return ["General", "SC", "ST", "OBC", "Other"].includes(value)
      ? ""
      : "Please select a category.";
  }
  if (field === "passingYear") {
    const year = Number(value);
    return Number.isInteger(year) && year >= 2000 && year <= 2100
      ? ""
      : "Passing year must be between 2000 and 2100.";
  }
  if (field === "declaration") {
    return value ? "" : "Please accept the declaration.";
  }

  const requiredLabels = {
    state: "State",
    city: "City",
    address: "Address",
    course: "Course",
    academicYear: "Academic year",
    lastQualification: "Last qualification",
  };
  return requiredLabels[field] ? validateRequired(value, requiredLabels[field]) : "";
}

export function validateAdmissionForm(data) {
  const fields = [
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
    "passingYear",
    "declaration",
  ];
  return Object.fromEntries(
    fields
      .map((field) => [field, validateAdmissionField(field, data[field])])
      .filter(([, error]) => error)
  );
}

export function validateContactField(field, value) {
  if (field === "name") return validatePersonName(value, { label: "Name" });
  if (field === "email") return validateEmail(value);
  if (field === "phone") return validateIndianMobile(value, { required: false });
  if (field === "message") return validateRequired(value, "Message");
  return "";
}

export function validateContactForm(data) {
  return Object.fromEntries(
    ["name", "email", "phone", "message"]
      .map((field) => [field, validateContactField(field, data[field])])
      .filter(([, error]) => error)
  );
}

export function validateRecruitmentField(field, value) {
  if (field === "name") return validatePersonName(value, { label: "Applicant name" });
  if (field === "email") return validateEmail(value);
  if (field === "phone") return validateIndianMobile(value, { label: "Phone number" });
  if (field === "dob") return validateDateOfBirth(value);
  if (field === "position") return validateRequired(value, "Position");
  if (field === "qualification") return validateRequired(value, "Qualification");
  return "";
}

export function validateRecruitmentForm(data, { hasResume, declaration } = {}) {
  const errors = Object.fromEntries(
    ["name", "email", "phone", "dob", "position", "qualification"]
      .map((field) => [field, validateRecruitmentField(field, data[field])])
      .filter(([, error]) => error)
  );
  if (!hasResume) errors.resume = "Please upload your resume or CV.";
  if (!declaration) errors.declaration = "Please accept the declaration.";
  return errors;
}

export function getFieldValidationClass(error, touched, value) {
  if (error) return "form-field-invalid";
  return touched && String(value ?? "").trim() ? "form-field-valid" : "";
}

export function preventNonDigitInput(event, onRejected) {
  const insertedText = event.nativeEvent?.data;
  if (insertedText && /\D/.test(insertedText)) {
    event.preventDefault();
    onRejected("Please enter digits only.");
  }
}

export function preventNonDigitPaste(event, onRejected) {
  const pastedText = event.clipboardData.getData("text");
  if (/\D/.test(pastedText)) {
    event.preventDefault();
    onRejected("Please enter digits only.");
  }
}
