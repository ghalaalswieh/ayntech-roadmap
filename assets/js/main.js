(function bootstrapMain(global) {
  const { loadState } = global.AyntechStore;
  const { renderBoard, setStatus, saveTask, closeModal, closeIfOutside } = global.AyntechUI;

  global.setStatus = setStatus;
  global.saveTask = saveTask;
  global.closeModal = closeModal;
  global.closeIfOutside = closeIfOutside;

  loadState();
  renderBoard();
})(window);
