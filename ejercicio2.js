// declaramos el contador a '0'
let contador = 0;

// declaramos las variables a usar
const resultado = document.getElementById("resultado");
const countBotton = document.getElementById("contar");
const resetBotton = document.getElementById("borrar");

// botón para contar
countBotton.addEventListener("click", () => {
    contador++; // con cada clic incrementa en 1
    resultado.textContent = contador;
});

// botón para borrar
resetBotton.addEventListener("click", () => {
    contador = 0;   // con el clic se iguala el contador a '0'
    resultado.textContent = contador;
});

