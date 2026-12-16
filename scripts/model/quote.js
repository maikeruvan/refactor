import checker from "../utilities/checker.js";

function createQuote({
  id = crypto.randomUUID(),
  text,
  author,
  source,
  dateAdded = new Date().toISOString(),
  isTrashed = false,
  dateTrashed = null,
} = {}) {}
