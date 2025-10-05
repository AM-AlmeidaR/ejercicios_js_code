// capturamos el input
const inputFiltro = document.getElementById("input_text");
// capturamos todos los li dentro de la lista
const lista = document.getElementById("lista");
const items = lista.getElementsByTagName("li");

// el evento input (se dispara en tiempo real al escribir)
inputFiltro.addEventListener("input", () => {
    const texto = inputFiltro.value.toLowerCase(); // cambiamos todo el input a minúsculas
    for (let item of items) {
        const contenido = item.textContent.toLowerCase();
        // mostrar solo los que coincidan con el texto del input
        if (contenido.includes(texto)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    }
});

