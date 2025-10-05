// Crea una aplicación de lista de tareas.
// • Cada tarea debe incluir un texto y un checkbox para marcarla como completada.
// • Las tareas se deben guardar en localStorage para que persistan incluso si la página se recarga.
// • Debe incluir un botón para limpiar todas las tareas completadas y actualizar el localStorage.

// tomamos el código del ejercicio 3 como base y modificamos los elementos según se necesite. Añadimos las funciones de guardar y cargar en localStorage y el checkbox para marcar como 'tarea completada'

// Capturamos elementos del DOM
const inputText = document.getElementById("input_text");
const addBtn = document.getElementById("add_text");
const clearInputBtn = document.getElementById("clear_input");
const deleteAllBtn = document.getElementById("delete_all");
const list = document.getElementById("list");

// Declaramos las variables 'Contadores'
const totalElem = document.getElementById("total");
const completedElem = document.getElementById("completed");
const pendingElem = document.getElementById("pending");

// Cargar tareas desde localStorage o inicializar array vacío
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Renderizar lista completa
function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.style.marginRight = "10px";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        // Texto
        const span = document.createElement("span");
        span.textContent = task.text;

        // Botón borrar individual
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.textContent = "Borrar";
        delBtn.style.marginLeft = "10px";
        delBtn.style.width = "100px";
        delBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    });

    updateCounters();
}

// Guardar tareas en localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Añadir nueva tarea
addBtn.addEventListener("click", () => {
    const text = inputText.value.trim();    // eliminamos espacios vacios al principio y final del texto
    if (text === "") {
        alert("El campo no puede estar vacío"); // alerta de texto vacío
        return;
    }
    tasks.push({ text, completed: false });
    inputText.value = "";   // limpiamos al añadir 
    inputText.focus();      // mantenemos el foco en el input
    saveTasks();
    renderTasks();
});

// Eliminar todas las tareas
deleteAllBtn.addEventListener("click", () => {
    if (tasks.length === 0) {
        alert("No hay tareas para eliminar");
        return;
    }

    const confirmDelete = confirm("¿Seguro que deseas eliminar todas las tareas?");
    if (confirmDelete) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
});

// Actualizar contadores 
function updateCounters() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalElem.textContent = total;
    completedElem.textContent = completed;
    pendingElem.textContent = pending;
}

// Inicializar al cargar la página 
renderTasks();

