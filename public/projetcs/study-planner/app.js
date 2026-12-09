const storageKey = 'erlind.study-planner.v1';
const form = document.querySelector('#add');
const message = document.querySelector('#message');
const filter = document.querySelector('#filter');
const list = document.querySelector('#tasks');
const saveButton = document.querySelector('#save');
const cancelButton = document.querySelector('#cancel');
const dateFormat = new Intl.DateTimeFormat('el-GR', { dateStyle: 'medium', timeZone: 'UTC' });
let editingId = null;
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (Array.isArray(saved)) tasks = saved;
} catch {
  message.textContent = 'Οι αποθηκευμένες εργασίες δεν ήταν διαθέσιμες.';
}

function update(nextTasks) {
  tasks = nextTasks;
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
    message.textContent = '';
  } catch {
    message.textContent = 'Η αποθήκευση δεν είναι διαθέσιμη. Οι αλλαγές ισχύουν μέχρι να κλείσεις τη σελίδα.';
  }
  render();
}

function resetForm() {
  editingId = null;
  form.reset();
  saveButton.textContent = 'Προσθήκη';
  cancelButton.hidden = true;
  document.querySelector('.panel h2').textContent = 'Νέα εργασία';
}

function render() {
  const completed = tasks.filter(task => task.done).length;
  document.querySelector('#progress').textContent = completed + ' από ' + tasks.length + ' ολοκληρωμένες';
  const visible = tasks.filter(task => filter.value === 'all' || (filter.value === 'done') === task.done)
    .sort((first, second) => first.due.localeCompare(second.due));
  list.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'Δεν υπάρχουν εργασίες σε αυτή την προβολή.';
    list.append(empty);
  }
  for (const task of visible) {
    const row = document.createElement('article');
    row.className = task.done ? 'task done' : 'task';
    const item = document.createElement('div');
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.done;
    check.addEventListener('change', () => update(tasks.map(entry => entry.id === task.id ? { ...entry, done: check.checked } : entry)));
    const title = document.createElement('strong');
    title.textContent = task.title;
    label.append(check, title);
    const details = document.createElement('small');
    details.textContent = task.subject + ' · ' + dateFormat.format(new Date(task.due + 'T12:00:00Z'));
    item.append(label, details);
    const controls = document.createElement('div');
    controls.className = 'row';
    const edit = document.createElement('button');
    edit.className = 'secondary';
    edit.textContent = 'Επεξεργασία';
    edit.addEventListener('click', () => {
      editingId = task.id;
      for (const field of ['title', 'subject', 'due']) form.elements[field].value = task[field];
      saveButton.textContent = 'Αποθήκευση';
      document.querySelector('.panel h2').textContent = 'Επεξεργασία εργασίας';
      cancelButton.hidden = false;
      form.elements.title.focus();
    });
    const remove = document.createElement('button');
    remove.className = 'secondary';
    remove.textContent = 'Διαγραφή';
    remove.addEventListener('click', () => {
      if (editingId === task.id) resetForm();
      update(tasks.filter(entry => entry.id !== task.id));
    });
    controls.append(edit, remove);
    row.append(item, controls);
    list.append(row);
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = form.elements.title.value.trim();
  const subject = form.elements.subject.value.trim();
  const due = form.elements.due.value;
  if (!title || !subject) {
    message.textContent = 'Συμπλήρωσε τον τίτλο και το μάθημα.';
    return;
  }
  const fields = { title, subject, due };
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
  update(editingId ? tasks.map(task => task.id === editingId ? { ...task, ...fields } : task) : [...tasks, { ...fields, id, done: false }]);
  resetForm();
  form.elements.title.focus();
});
cancelButton.addEventListener('click', resetForm);
filter.addEventListener('change', render);
render();
