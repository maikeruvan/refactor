//

function createTableController({ db, model, view } = {}) {
  function onLoad() {
    // check db and get all quotes

    // if there are active quotes
    // render the table with active mode
    view.renderTable();

    // bind the handlers
    // Initializes the listeners
    view.bindHandlers({
      ondEdit: handleEdit,
      onTrash: handleTrash,
      onRestore: handleRestore,
      onPermanentDelete: handlePermanentDelete,
    });
  }

  function onUnload() {
    // Do any DOM clearing if needed
    // Removes the listeners
    view.unBindHandlers();
  }

  function handleEdit(id) {}

  function handleTrash(id) {}

  function handleRestore(id) {}

  function handlePermanentDelete(id) {}
}

const tableController = createTableController();
