import quoteTable from "./scripts/view/table.js";

const quoteRecord = [];

const quote1 = {
  id: "test",
  text: "Do not ask for a lighter burden, ask for a stronger back beech",
  author: "NA",
  source: "NA",
  dateAdded: "2026-12-15T11:50:00.000Z",
  isTrashed: false,
  dateTrashed: null,
};

const quote2 = {
  id: "test",
  text: "Do not ask for a lighter burden, ask for a stronger back beech",
  author: "NA",
  source: "NA",
  dateAdded: "2026-12-16T08:16:00.000Z",
  isTrashed: false,
  dateTrashed: null,
};

// quoteRecord.push(quote1);
// quoteRecord.push(quote2);

const tableValue = {
  mode: "trashed",
  dataToRender: quoteRecord,
};

quoteTable.renderTable(tableValue);
