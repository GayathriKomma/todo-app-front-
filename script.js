const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

function addTodo() {
  const task = input.value.trim();
  if (task === '') return;

  const li = document.createElement('li');
  
  li.innerHTML = `
    <span>${task}</span>
    <div class="task-buttons">
      <button class="complete-btn"><i class="fa fa-check"></i></button>
      <button class="edit-btn"><i class="fa fa-pen"></i></button>
      <button class="delete-btn"><i class="fa fa-trash"></i></button>
    </div>
  `;

  const span = li.querySelector('span');
  const completeBtn = li.querySelector('.complete-btn');
  const editBtn = li.querySelector('.edit-btn');
  const deleteBtn = li.querySelector('.delete-btn');

  completeBtn.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  editBtn.addEventListener('click', () => {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== '') {
      span.textContent = newTask.trim();
    }
  });

  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  todoList.appendChild(li);
  input.value = '';
}

addBtn.addEventListener('click', addTodo);
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo();
});
