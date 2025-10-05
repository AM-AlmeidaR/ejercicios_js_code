// generamos colores aleatorios en formato rgb

const colorAleatorio = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
};

// agragamos el addEventListener para que al hacer click en el boton cambie el color de fondo
document.getElementById("cambiar_color").addEventListener("click", () => {
    document.body.style.backgroundColor = colorAleatorio();
});

// el color de la fuente lo cambiamos en el css con la propiedad mix-blend-mode: difference
