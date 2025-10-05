// Ejercicio 8:
// Crea una página con un campo de texto donde el usuario pueda escribir un párrafo.
// • Muestra en tiempo real el número de caracteres y palabras ingresados debajo del campo.
// • Palabras deben ser separadas por espacios, y los caracteres no deben incluir espacios ni saltos de
// línea.


// declaramos las variables necesarias: el textarea y los elementos donde mostraremos los contadores
const textarea = document.getElementById('content');
const wordCountElem = document.getElementById('word-count');
const charCountElem = document.getElementById('char-count');
const clearButton = document.getElementById('remove');

// función para contar palabras y caracteres
function updateCounts() {
    const text = textarea.value;    // captura el contenido del textarea
    const words = text.trim().split(/\s+/).filter(word => word.length > 0); // trim() elimina los espacios vacíos al principio y final del texto. split(/\s+/) divide el texto en palabras separandolas por los espacios vacios y crea un array. filter(word => word.length > 0) elimina las espacios vacíos que puedan surgir por varios espacios consecutivos
    const charCount = text.replace(/\s/g, '').length; // elimina todos los espacios y cuenta los caracteres

    wordCountElem.textContent = words.length;   // actualiza el contador de palabras
    charCountElem.textContent = charCount;  // actualiza el contador de caracteres
}
// agrega un event listener para actualizar los contadores en tiempo real
textarea.addEventListener('input', updateCounts);

// inicializa los contadores al cargar la página
updateCounts();

// función para borrar el contenido del textarea y reiniciar los contadores
function clearContent() {
    textarea.value = '';
    wordCountElem.textContent = '0';
    charCountElem.textContent = '0';
}
clearButton.addEventListener('click', clearContent);    // agrega un event listener al botón de borrar

