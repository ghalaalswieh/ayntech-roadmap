(function bootstrapStore(global) {
  const STORAGE_KEY = 'ayntech-roadmap';
  let state = {};

  function loadState() {
    try {
      state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      state = {};
    }
  }

  function getTaskState(id) {
    return state[id] || { status: 'todo', notes: '' };
  }

  function saveTaskState(id, nextValue) {
    state[id] = nextValue;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  global.AyntechStore = {
    loadState,
    getTaskState,
    saveTaskState,
  };
})(window);
