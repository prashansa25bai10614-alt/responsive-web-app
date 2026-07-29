// Modern JavaScript (ES6+) DOM Manipulation Logic

document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Function to add a new task dynamically
    const addTask = () => {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            alert('Please enter a valid task!');
            return;
        }

        // Create elements using DOM API
        const li = document.createElement('li');
        li.className = 'list-group-item task-item d-flex justify-content-between align-items-center mb-2 shadow-sm rounded';
        
        li.innerHTML = `
            <span>${taskText}</span>
            <button class="btn btn-sm btn-danger delete-btn">Delete</button>
        `;

        // Event listener for task deletion
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
        });

        // Append to list & clear input
        taskList.appendChild(li);
        taskInput.value = '';
    };

    // Event listeners
    addTaskBtn.addEventListener('click', addTask);
    
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});