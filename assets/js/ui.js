(function bootstrapUI(global) {
  const { PHASES, STATUS_LABELS, STATUS_CLASS } = global.AyntechData;
  const { getTaskState, saveTaskState } = global.AyntechStore;

  let currentTaskId = null;
  let currentStatus = 'todo';

  function renderBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';

    let total = 0;
    let done = 0;
    let inProgress = 0;
    let blocked = 0;

    PHASES.forEach((phase) => {
      const section = document.createElement('div');
      const completedInPhase = phase.tasks.filter((task) => getTaskState(task.id).status === 'done').length;

      section.innerHTML = `
        <div class="phase-header">
          <div class="phase-dot" style="background:${phase.color}"></div>
          <div class="phase-title">${phase.title}</div>
          <div class="phase-count">${completedInPhase}/${phase.tasks.length} منجز</div>
        </div>
        <div class="tasks-grid" id="grid-${phase.id}"></div>
      `;

      board.appendChild(section);
      const grid = section.querySelector(`#grid-${phase.id}`);

      phase.tasks.forEach((task) => {
        total += 1;
        const taskState = getTaskState(task.id);

        if (taskState.status === 'done') done += 1;
        if (taskState.status === 'inprogress') inProgress += 1;
        if (taskState.status === 'blocked') blocked += 1;

        const card = document.createElement('div');
        card.className = `task-card${taskState.status === 'done' ? ' done' : ''}`;
        card.innerHTML = `
          <div class="task-top">
            <div class="task-title">${task.title}</div>
          </div>
          <div class="task-desc">${task.desc}</div>
          <div class="task-meta">
            <span class="tag" style="background:${phase.color}22;color:${phase.color}">${phase.title}</span>
            <button class="status-btn ${STATUS_CLASS[taskState.status]}">${STATUS_LABELS[taskState.status]}</button>
          </div>
          ${taskState.notes ? `<div style="margin-top:.6rem;font-size:.78rem;color:var(--muted);border-top:1px solid var(--border);padding-top:.5rem">${taskState.notes}</div>` : ''}
        `;

        card.onclick = () => openModal(task);
        grid.appendChild(card);
      });
    });

    document.getElementById('total-count').textContent = total;
    document.getElementById('done-count').textContent = done;
    document.getElementById('progress-count').textContent = inProgress;
    document.getElementById('blocked-count').textContent = blocked;

    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById('pct-label').textContent = `${pct}%`;
    document.getElementById('progress-fill').style.width = `${pct}%`;
  }

  function openModal(task) {
    currentTaskId = task.id;

    const taskState = getTaskState(task.id);
    currentStatus = taskState.status;

    document.getElementById('m-title').textContent = task.title;
    document.getElementById('m-desc').textContent = task.desc;
    document.getElementById('m-notes').value = taskState.notes || '';

    updateStatusOptions();
    document.getElementById('overlay').classList.add('open');
  }

  function updateStatusOptions() {
    ['todo', 'inprogress', 'done', 'blocked'].forEach((status) => {
      const element = document.getElementById(`opt-${status}`);
      element.className = `status-opt${currentStatus === status ? ` active-${status}` : ''}`;
    });
  }

  function setStatus(status) {
    currentStatus = status;
    updateStatusOptions();
  }

  function saveTask() {
    if (!currentTaskId) {
      return;
    }

    saveTaskState(currentTaskId, {
      status: currentStatus,
      notes: document.getElementById('m-notes').value,
    });

    renderBoard();
    closeModal();
  }

  function closeModal() {
    document.getElementById('overlay').classList.remove('open');
    currentTaskId = null;
  }

  function closeIfOutside(event) {
    if (event.target === document.getElementById('overlay')) {
      closeModal();
    }
  }

  global.AyntechUI = {
    renderBoard,
    setStatus,
    saveTask,
    closeModal,
    closeIfOutside,
  };
})(window);
