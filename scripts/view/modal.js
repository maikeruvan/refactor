function createAppModal(modalSelector) {
  let isListening = false;
  let eventHandlers = {};

  const appModal = document.getElementById(modalSelector);

  if (!appModal) {
    throw new Error(
      `Modal element with id '${modalSelector}' was not found in the HTML DOM!`,
    );
  }

  function bindHandlers() {
    if (!isListening) {
      appModal.addEventListener("click", handleModalClick);
      isListening = true;
    }
  }

  function unbindHandlers() {
    if (isListening) {
      appModal.removeEventListener("click", handleModalClick);
      isListening = false;
    }
  }

  function handleModalClick(event) {}

  function renderContent(content) {}

  function clearContent() {}

  function open({ contentToRender, callbacks } = {}) {
    eventHandlers = callbacks;

    renderContent(contentToRender);

    bindHandlers();
    appModal.showModal();
  }

  function close() {
    clearContent();
    unbindHandlers();
    appModal.close();
  }

  return {
    open,
    close,
  };
}

const appModal = createAppModal("app-modal");

export default appModal;
