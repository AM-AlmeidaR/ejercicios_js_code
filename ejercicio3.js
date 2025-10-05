// declaramos las variables
let input_text = "";

// capturar el texto que introduzca el user en el campo input
input_text = document.getElementById("input_text");

// función para añadir el texto del input al li

document.getElementById("add_text").addEventListener("click", () => {
    if (input_text.value.trim() == "") { // Evita agregar li vacío
        alert("El campo no puede estar vacío");
        return;
    }
    let li = document.createElement("li");
    li.textContent = input_text.value;

    // Crear botón borrar
    let botonBorrar = document.createElement("button");
    botonBorrar.textContent = "Borrar";
    botonBorrar.style.marginLeft = "10px";
    botonBorrar.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(botonBorrar);
    document.getElementById("list").appendChild(li);
    document.getElementById("delete").style.display = "inline"; // Mostrar botón borrar al añadir texto
    input_text.value = ""; // Limpiar el campo input
    
});


// función para borrar el texto del li de la última linea ***opcional***
document.getElementById("delete").addEventListener("click", () => { // seleccionamos el ul
    let list = document.getElementById("list"); // si el ul tiene un hijo (li) lo borramos
    if (list.lastElementChild) {   // lastChild selecciona el último hijo del ul
        list.removeChild(list.lastElementChild);   // removeChild elimina el último hijo
    }
});


