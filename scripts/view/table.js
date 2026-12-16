import formatter from "../utilities/formatter.js";
import checker from "../utilities/checker.js";
import nodeBuilder from "../utilities/node-builder.js";

function createTable(tableSelector) {
  let eventHandlers = {};
  let isListening = false;

  // Because of this here, I didn't have to use if/else and multiple loops
  const MODE_CONFIG = {
    active: {
      dateHeader: "Date Added",
      dataKey: "dateAdded",
      actionButtons: () => [buildEditBtn(), buildTrashBtn()], // returns an array of 2 button nodes
    },
    trashed: {
      dateHeader: "Date Trashed",
      dataKey: "dateTrashed",
      actionButtons: () => [buildRestoreBtn(), buildPermanentDeleteBtn()], // returns an array of 2 button nodes
    },
  };

  const BASE_HEADER = ["ID", "Quote", "Author", "Source"];

  const quoteTable = document.getElementById(tableSelector);

  function handleTableClick(event) {
    // Do the DOM traversal and click checking
    // call eventHandlers using ? chaining and the name of the event reference onEdit
    // if event.target is editing call eventHandlers.onEdit?.(args)
  }

  function bindHandlers(callbacks) {
    eventHandlers = callbacks;

    if (!isListening) {
      // add the actual click listener and pass handleTableClick
      isListening = true;
    }
  }

  function unbindHandlers() {
    eventHandlers = {};
    // remove the listener and pass handleTableClick so it gets removed
    isListening = false;
  }

  function renderTable({ mode, dataToRender } = {}) {
    if (!checker.isNotEmptyString(mode)) {
      throw new TypeError(
        `Rendering table requires <mode> to be a non-empty string! Received: ${mode}`,
      );
    }

    // Checks if the passed mode exists as a config key/property
    if (!MODE_CONFIG[mode]) {
      throw new Error(`The supplied value ${mode} is not a valid table mode!`);
    }

    if (!Array.isArray(dataToRender)) {
      throw new TypeError(
        `Expects <dataToRender> to be an array! Received: ${dataToRender}`,
      );
    }

    // Will hold the entire table contents
    const tableDataFragment = document.createDocumentFragment();

    const currentModeConfig = MODE_CONFIG[mode];

    // New array containing what my table needs
    const headerValues = [
      ...BASE_HEADER,
      currentModeConfig.dateHeader,
      "Actions",
    ];

    const tableHeader = buildTableHeader(headerValues);

    if (dataToRender.length === 0) {
      const emptyTableRow = buildEmptyTableRow(headerValues.length);

      const tableBody = buildTableBody(emptyTableRow);

      tableDataFragment.append(tableHeader, tableBody);

      quoteTable.replaceChildren(tableDataFragment);

      return;
    }

    const tableRowFragment = document.createDocumentFragment();

    // Every <data> here is a single quote object
    dataToRender.forEach((data) => {
      const tableActionBtns = buildTableActionBtns(mode);

      // Extract the necessary quote values to form my quote table
      const validQuoteFormat = {
        id: data.id,
        text: data.text,
        author: data.author,
        source: data.source,
        dateValue: data[currentModeConfig.dataKey],
        actions: tableActionBtns,
      };

      const tableRow = buildTableRow(validQuoteFormat, "quote-table__row");

      tableRowFragment.appendChild(tableRow);
    });

    const tableBody = buildTableBody(tableRowFragment);

    tableDataFragment.append(tableHeader, tableBody);

    // Render to the DOM
    quoteTable.replaceChildren(tableDataFragment);
  }

  function buildTableHeader(headers) {
    if (!checker.isNotEmptyArray(headers)) {
      throw new TypeError(
        `Unable to build <thead> node: Expects <${headers}> to be a non-empty array!`,
      );
    }

    const tHead = document.createElement("thead");
    const tr = document.createElement("tr");

    headers.forEach((header) => {
      const th = document.createElement("th");

      th.textContent = header;

      tr.appendChild(th);
    });

    tHead.appendChild(tr);

    return tHead;
  }

  // Builds just one <tbody> and insert just one fragment
  // the fragment either just have one row or multiple rows
  function buildTableBody(rowsToRender) {
    if (!(rowsToRender instanceof Node)) {
      throw new TypeError(`Expected ${rowsToRender} to be a DOM node!`);
    }

    const tBody = document.createElement("tbody");

    tBody.appendChild(rowsToRender);

    return tBody;
  }

  // Builds exactly one table row <tr>
  function buildTableRow(rowData, className = "") {
    if (!checker.isNotEmptyObject(rowData)) {
      throw new TypeError(
        `Unable to build <tr> node: Expects <${rowData}> to be a non-empty object!`,
      );
    }

    const tr = document.createElement("tr");

    tr.id = rowData.id;
    if (className) tr.classList.add(className);

    const rowDataKeys = Object.keys(rowData);

    if (!checker.isNotEmptyArray(rowDataKeys)) {
      throw new TypeError(`${rowData} doesn't appear to have iterable keys!`);
    }

    rowDataKeys.forEach((rowDataKey) => {
      const td = document.createElement("td");

      if (rowDataKey === "actions") {
        td.classList.add("quote-table__actions");
        td.appendChild(rowData[rowDataKey]); // actions here should be a DOM

        tr.appendChild(td);
        return; // This is important
      }

      if (rowDataKey === "dateValue") {
        const dateToDisplay = checker.isLessThanAMinute(rowData[rowDataKey])
          ? "Just Now"
          : formatter.toAmericanDate(rowData[rowDataKey]);

        td.textContent = dateToDisplay;

        tr.appendChild(td);
        return; // I will remember this
      }

      td.textContent = rowData[rowDataKey];

      tr.appendChild(td);
    });

    return tr;
  }

  function buildEmptyTableRow(headerColumnLength) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");

    td.colSpan = headerColumnLength;
    td.textContent = "No Quotes Available!";
    tr.appendChild(td);

    return tr;
  }

  function buildTableActionBtns(mode) {
    const fragment = document.createDocumentFragment();

    // Array of 2 button nodes
    const actionBtns = MODE_CONFIG[mode].actionButtons();

    fragment.replaceChildren(...actionBtns);

    return fragment;
  }

  function buildEditBtn() {
    const editSvg = nodeBuilder.buildSvgIcon(
      "M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z",
    );

    const editBtn = nodeBuilder.buildBtn(editSvg, {
      btnAction: "edit-btn",
      className: "quote-table__edit-btn",
      ariaLabel: "Edit Quote",
    });

    return editBtn;
  }

  function buildTrashBtn() {
    const trashSvg = nodeBuilder.buildSvgIcon(
      "M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z",
    );

    const trashBtn = nodeBuilder.buildBtn(trashSvg, {
      btnAction: "trash-btn",
      className: "quote-table__trash-btn",
      ariaLabel: "Trash Quote",
    });

    return trashBtn;
  }

  function buildRestoreBtn() {
    const restoreSvg = nodeBuilder.buildSvgIcon(
      "M11,16h2V11.85l1.6,1.55L16,12L12,8L8,12l1.4,1.4L11,11.85V16ZM7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM7,6V19V6Z",
    );

    const restoreBtn = nodeBuilder.buildBtn(restoreSvg, {
      btnAction: "restore-btn",
      className: "quote-table__restore-btn",
      ariaLabel: "Restore Quote",
    });

    return restoreBtn;
  }

  function buildPermanentDeleteBtn() {
    const permanentDeleteSvg = nodeBuilder.buildSvgIcon(
      "M9.4,16.5L12,13.9l2.6,2.6L16,15.1l-2.6-2.6L16,9.9L14.6,8.5L12,11.1L9.4,8.5L8,9.9l2.6,2.6L8,15.1l1.4,1.4ZM7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM7,6V19V6Z",
    );

    const permanentDeleteBtn = nodeBuilder.buildBtn(permanentDeleteSvg, {
      btnAction: "permanent-delete-btn",
      className: "quote-table__permanent-delete-btn",
      ariaLabel: "Permanently Delete Quote",
    });

    return permanentDeleteBtn;
  }

  return {
    renderTable,
    bindHandlers,
    unbindHandlers,
  };
}

// Allows me to reuse and inject any DOM container I want
const quoteTable = createTable("quote-record-table");

export default quoteTable;

// TODO - to refactor my for buildButton methods
// const ACTION_BUTTON_SPECS = {
//   edit: {
//     path: "M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z",
//     btnAction: "edit-btn",
//     className: "quote-table__edit-btn",
//     ariaLabel: "Edit Quote",
//   },
//   // ...trash, restore, permanentDelete
// };

// function createActionBtn({ path, btnAction, className, ariaLabel }) {
//   const svg = nodeBuilder.buildSvgIcon(path);
//   return nodeBuilder.buildBtn(svg, { btnAction, className, ariaLabel });
// }
