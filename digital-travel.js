/* Digital travel tools — local browser functionality, no server required. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const safeRead = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const safeWrite = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be disabled */ } };

  // Security checklist progress
  const checklist = $('#safetyChecklist');
  if (checklist) {
    const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
    const saved = safeRead('taw_safety_checks', []);
    boxes.forEach((box, index) => {
      box.checked = Boolean(saved[index]);
      box.addEventListener('change', updateSafety);
    });
    function updateSafety() {
      const values = boxes.map(box => box.checked);
      safeWrite('taw_safety_checks', values);
      const done = values.filter(Boolean).length;
      $('#safetyProgressText').textContent = `${done} of ${boxes.length} completed`;
      $('#safetyProgressBar').style.width = `${done / boxes.length * 100}%`;
    }
    updateSafety();
  }

  // Trip preparation list
  const taskForm = $('#travelTaskForm');
  const taskInput = $('#travelTaskInput');
  const taskList = $('#travelTaskList');
  let tasks = safeRead('taw_travel_tasks', []);
  function renderTasks() {
    if (!taskList) return;
    taskList.replaceChildren();
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = task.done ? 'done' : '';
      const toggle = document.createElement('button');
      toggle.type = 'button'; toggle.className = 'task-toggle'; toggle.setAttribute('aria-label', task.done ? 'Mark as not done' : 'Mark as done');
      toggle.textContent = task.done ? '✓' : '';
      toggle.addEventListener('click', () => { tasks[index].done = !tasks[index].done; persistTasks(); });
      const text = document.createElement('span'); text.textContent = task.text;
      const remove = document.createElement('button');
      remove.type = 'button'; remove.className = 'task-remove'; remove.textContent = '×'; remove.setAttribute('aria-label', 'Delete task');
      remove.addEventListener('click', () => { tasks.splice(index, 1); persistTasks(); });
      li.append(toggle, text, remove); taskList.append(li);
    });
    const remaining = tasks.filter(task => !task.done).length;
    $('#travelTaskCount').textContent = `${tasks.length} tasks · ${remaining} remaining`;
  }
  function persistTasks() { safeWrite('taw_travel_tasks', tasks); renderTasks(); }
  taskForm?.addEventListener('submit', event => {
    event.preventDefault(); const text = taskInput.value.trim();
    if (!text) return;
    tasks.unshift({ text, done: false, id: Date.now() }); taskInput.value = ''; persistTasks(); taskInput.focus();
  });
  $('#clearTravelTasks')?.addEventListener('click', () => { tasks = tasks.filter(task => !task.done); persistTasks(); });
  renderTasks();

  // Budget calculator
  const budget = $('#smartBudget'), days = $('#smartDays'), people = $('#smartPeople');
  function calculateBudget() {
    const total = Number(budget.value), dayCount = Number(days.value), travelerCount = Number(people.value);
    const valid = total > 0 && dayCount > 0 && travelerCount > 0 && [total, dayCount, travelerCount].every(Number.isFinite);
    $('#dailyBudgetResult').textContent = valid ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total / dayCount / travelerCount) : '—';
    $('#budgetBreakdown').textContent = valid ? `$${total.toLocaleString('en-US')} ÷ ${dayCount} days ÷ ${travelerCount} travelers` : 'Enter positive numbers in all fields';
  }
  [budget, days, people].forEach(input => input?.addEventListener('input', calculateBudget));
  calculateBudget();
})();
