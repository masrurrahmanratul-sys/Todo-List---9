// load from localStorage or create default
let projects = [];
let currentproject;

// try to load saved data
const saved = localStorage.getItem("projects");

if (saved) {
    projects = JSON.parse(saved);

    currentproject = projects.length > 0 ? projects[0] : projectfactory("Default")  ;
} else {
    currentproject = projectfactory("Default");
    projects.push(currentproject);
    currentproject.todos.push(todofactory("Example Task", "This is an example task. You can delete it or edit it.", "2024-12-31", "", [], "High")); 
    
}

// save to localStorage
function saveToStorage() {
    localStorage.setItem("projects", JSON.stringify(projects));
}

// display all todos on page
function displayTodos() {
    const todolist = document.getElementById('todolist');
    todolist.innerHTML = ""; // clear first

    currentproject.todos.forEach(function(todo, index) {
        const li = document.createElement('li');
        li.dataset.priority = todo.priority;

        // todo title
        const title = document.createElement('p');
        title.textContent = todo.name;
        title.style.fontWeight = "500";

        // due date
        const date = document.createElement('p');
        date.textContent = `Due: ${todo.dueDate}`;
        date.style.fontSize = "0.8rem";
        date.style.color = "#9aa0a6";

        // priority
        const priority = document.createElement('p');
        priority.textContent = `Priority: ${todo.priority}`;
        priority.style.fontSize = "0.8rem";

        // delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.style.marginTop = "8px";
        deleteBtn.style.background = "transparent";
        deleteBtn.style.border = "1px solid #f28b82";
        deleteBtn.style.color = "#f28b82";
        deleteBtn.style.padding = "4px 10px";
        deleteBtn.style.borderRadius = "4px";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.fontSize = "0.8rem";

        // when delete is clicked
        deleteBtn.addEventListener('click', function() {
            currentproject.todos.splice(index, 1); // remove from array
            saveToStorage();
            displayTodos(); // refresh display
        });

        li.appendChild(title);
        li.appendChild(date);
        li.appendChild(priority);
        li.appendChild(deleteBtn);
        todolist.appendChild(li);
    });
}

// display projects
function displayProjects() {
    const projectlist = document.getElementById('projectlist');
    projectlist.innerHTML = "";

    projects.forEach(function(project, index) {
        const li = document.createElement('li');
        li.textContent = project.name;

        // click to switch project
        li.addEventListener('click', function() {
            currentproject = projects[index];
            document.getElementById('current-project-name').textContent = project.name;
            displayTodos();
        });
     
         // create delete button for project
         const deleteBtn2 = createdeleteBtn2(index);  

        projectlist.appendChild(li);
        projectlist.appendChild(deleteBtn2);

        });
    };


const createdeleteBtn2 = function(index) {
    const deleteBtn2 = document.createElement('button');
    deleteBtn2.textContent = "Delete";
    deleteBtn2.style.marginLeft = "8px";
    deleteBtn2.style.background = "transparent";
    deleteBtn2.style.border = "1px solid #f28b82";
    deleteBtn2.style.color = "#f28b82";
    deleteBtn2.style.padding = "4px 10px";
    deleteBtn2.style.borderRadius = "4px";
    deleteBtn2.style.cursor = "pointer";
    deleteBtn2.style.fontSize = "0.8rem";

    // when delete is clicked
    deleteBtn2.addEventListener('click', function() {
        projects.splice(index, 1); // remove from array
        if (currentproject === projects[index]) {
            currentproject = projects.length > 0 ? projects[0] : projectfactory("Default");
            document.getElementById('current-project-name').textContent = currentproject.name;
            displayTodos();
        }
        saveToStorage();
        displayProjects(); // refresh display
    });

    return deleteBtn2;
};


// add todo button
const addbtn = document.getElementById('add-btn');
addbtn.addEventListener('click', function() {
    const input = document.getElementById('task-input').value;
    const priority = document.getElementById('priority').value;
    const duedate = document.getElementById('date-input').value;

    if (input === "") return;

    const newtodo = todofactory(input, "", duedate, "", [], priority);
    currentproject.todos.push(newtodo);
    saveToStorage();
    displayTodos();

    document.getElementById('task-input').value = '';
    document.getElementById('date-input').value = '';
});

// add project button
const addprojectbtn = document.getElementById('add-project-btn');
addprojectbtn.addEventListener('click', function() {
    const projectname = document.getElementById('project-input').value;
    if (projectname === "") return;

    const newproject = projectfactory(projectname);
    projects.push(newproject);
    saveToStorage();
    displayProjects();

    document.getElementById('project-input').value = '';
});

// initial display
displayTodos();
displayProjects();
