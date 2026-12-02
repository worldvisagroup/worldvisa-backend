/**
 * Helpers shared by the technical assessment routes.
 */

/**
 * Today's date in IST (Asia/Kolkata) as YYYY-MM-DD.
 * Computed on every call, never cache the result at module level.
 * `en-CA` formats dates as YYYY-MM-DD.
 */
function getTodayIST() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const UNMARRIED_VALUES = new Set(["unmarried", "single", "nevermarried"]);

/**
 * True when maritalStatus means the applicant has no spouse.
 * Case-insensitive; ignores spaces, hyphens and underscores
 * ("Un-married", "un married", "UNMARRIED", "Single", "Never Married").
 */
function isUnmarried(maritalStatus) {
  if (typeof maritalStatus !== "string") return false;
  const normalized = maritalStatus.toLowerCase().replace(/[\s\-_]+/g, "");
  return UNMARRIED_VALUES.has(normalized);
}

/**
 * Unmarried applicants get fixed spouse values, whatever the caller sent.
 * Other applicants are returned unchanged.
 */
function normalizeSpouseFields({ maritalStatus, spouseAge, spouseEnglishLanguage, spouseEligibleForAssessment }) {
  if (isUnmarried(maritalStatus)) {
    return {
      spouseAge: "N/A",
      spouseEnglishLanguage: "N/A",
      spouseEligibleForAssessment: false,
    };
  }
  return { spouseAge, spouseEnglishLanguage, spouseEligibleForAssessment };
}

/**
 * Overwrite the "Report Date" row of a Field | Value markdown table with the
 * given date, so the date never depends on what the model wrote.
 * If the table has no Report Date row, it is returned unchanged.
 */
function setReportDateInTable(markdownTable, date = getTodayIST()) {
  if (typeof markdownTable !== "string") return markdownTable;
  return markdownTable.replace(
    /^(\|\s*Report Date\s*\|)[^|\n]*(\|?)\s*$/gim,
    (_m, head, tail) => `${head} ${date} ${tail || "|"}`
  );
}

module.exports = { getTodayIST, isUnmarried, normalizeSpouseFields, setReportDateInTable };
