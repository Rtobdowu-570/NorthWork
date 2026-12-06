// src/utils/constants.js
// Shared values used by filterJobs, FilterPanel, FilterSheet and ActiveFilters.
// Keep these spellings identical to the values in data/jobs.json.

// Job type checkboxes. Must match job.type exactly.
export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

// Location dropdown default. Means "don't filter by location".
export const ANY_LOCATION = "Anywhere";

// Minimum salary pills. label is shown, value is what gets stored and compared.
export const SALARY_OPTIONS = [
  { label: "Any", value: 0 },
  { label: "200k+", value: 200000 },
  { label: "300k+", value: 300000 },
  { label: "500k+", value: 500000 },
  { label: "700k+", value: 700000 },
];

// Sort dropdown options.
export const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Salary, high to low", value: "salary-desc" },
];

// Starting values for the filters object in HomePage.
// "Clear all" resets back to these.
export const DEFAULT_FILTERS = {
  query: "",
  types: [],
  location: ANY_LOCATION,
  remoteOnly: false,
  minSalary: 0,
  savedOnly: false,
  sort: "newest",
};

// How long to wait after typing before filtering (used by useDebounce).
export const SEARCH_DEBOUNCE_MS = 300;

// localStorage key for the list of saved job ids.
export const SAVED_JOBS_KEY = "northwork:savedJobs";
