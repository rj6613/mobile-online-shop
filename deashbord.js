script>


function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';
}


function submitForm() {
  const studentName = document.getElementById('student-name').value;
  const grade = document.getElementById('grade').value;
  const subject = document.getElementById('subject').value;
  if (studentName && grade && subject) {
    alert(`Form submitted for ${studentName}, Grade: ${grade}, Subject: ${subject}`);
  } else {
    alert('Please fill out all fields.');
  }
}

function addTodo() {
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');

  if (todoInput.value.trim() === '') {
    alert('Please enter a task.');
    return;
  }

  const li = document.createElement('li');

  const taskText = document.createElement('span');
  taskText.textContent = todoInput.value;

  const buttonContainer = document.createElement('div');
  buttonContainer.className = 'todo-buttons';

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.className = 'edit-btn';
  editBtn.onclick = function() {
    editTask(taskText);
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = function() {
    todoList.removeChild(li);
  };

  buttonContainer.appendChild(editBtn);
  buttonContainer.appendChild(deleteBtn);

  li.appendChild(taskText);
  li.appendChild(buttonContainer);
  todoList.appendChild(li);
  todoInput.value = '';
}

function editTask(taskText) {
  const newText = prompt('Edit your task:', taskText.textContent);
  if (newText !== null && newText.trim() !== '') {
    taskText.textContent = newText;
  }
}
</script>
</body>
<script>
  
  
  function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.style.display = 'none');
    document.getElementById(sectionId).style.display = 'block';
  }
  
  
  function submitForm() {
    const studentName = document.getElementById('student-name').value;
    const grade = document.getElementById('grade').value;
    const subject = document.getElementById('subject').value;
    if (studentName && grade && subject) {
      alert(`Form submitted for ${studentName}, Grade: ${grade}, Subject: ${subject}`);
    } else {
      alert('Please fill out all fields.');
    }
  }
  
  function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
  
    if (todoInput.value.trim() === '') {
      alert('Please enter a task.');
      return;
    }
  
    const li = document.createElement('li');
  
    const taskText = document.createElement('span');
    taskText.textContent = todoInput.value;
  
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'todo-buttons';
  
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.onclick = function() {
      editTask(taskText);
    };
  
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = function() {
      todoList.removeChild(li);
    };
  
    buttonContainer.appendChild(editBtn);
    buttonContainer.appendChild(deleteBtn);
  
    li.appendChild(taskText);
    li.appendChild(buttonContainer);
    todoList.appendChild(li);
    todoInput.value = '';
  }
  
  function editTask(taskText) {
    const newText = prompt('Edit your task:', taskText.textContent);
    if (newText !== null && newText.trim() !== '') {
      taskText.textContent = newText;
    }
  }
  </script>
  </body>
  
 </body>