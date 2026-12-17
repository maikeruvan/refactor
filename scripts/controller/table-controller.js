import quoteTable from "../view/table.js";
import appModal from "../view/modal.js";

const quoteRecord = [];

// MOCK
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
  id: "tsaest",
  text: "Do not ask for a lighter burden, ask for a stronger back beech",
  author: "NA",
  source: "NA",
  dateAdded: "2026-12-16T08:16:00.000Z",
  isTrashed: false,
  dateTrashed: null,
};

quoteRecord.push(quote1);
quoteRecord.push(quote2);

const tableValue = {
  mode: "active",
  dataToRender: quoteRecord,
};
// MOCK END

function createTableController({ appModalView, quoteTableView } = {}) {
  function onLoad() {
    // check db and get all quotes

    // if there are active quotes
    // render the table with active mode
    quoteTableView.renderTable(tableValue);

    // bind the handlers
    // Initializes the listeners
    quoteTableView.bindHandlers({
      onEdit: handleEdit,
      onTrash: handleTrash,
      onRestore: handleRestore,
      onPermanentDelete: handlePermanentDelete,
    });
  }

  function onUnload() {
    // Do any DOM clearing if needed
    // Removes the listeners
    quoteTableView.unbindHandlers();
  }

  function handleEdit(id) {
    appModalView.open();
    console.log("edit");
  }

  function handleTrash(id) {
    console.log("trash");
  }

  function handleRestore(id) {
    console.log("restore");
  }

  function handlePermanentDelete(id) {
    console.log("delete");
  }

  return { onLoad };
}

const quoteTableView = quoteTable;
const appModalView = appModal;

const tableController = createTableController({ appModalView, quoteTableView });
export default tableController;
