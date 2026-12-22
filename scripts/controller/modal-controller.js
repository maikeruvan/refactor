import appModal from "../view/modal.js";

function createAppModalController({ appModalView } = {}) {
  function onOpen() {
    appModalView.open();
  }
  function onClose() {}

  return {
    onOpen,
  };
}

const appModalView = appModal;
const appModalController = createAppModalController({ appModalView });

export default appModalController;
