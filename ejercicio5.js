// capturamos el contenido de los inputs

const input1 = document.getElementById("input-1");
const input2 = document.getElementById("input-2");

// capturamos los botones de las operaciones
const buttons = document.querySelectorAll(".op button");

// capturamos el botón clear
const clearButton = document.getElementById("clear");

// capturamos el lugar donde se mostrará el resultado
const resultado = document.getElementById("result");

// función para realizar la operación
function calcular(operacion) {
    const valor1 = parseFloat(input1.value);
    const valor2 = parseFloat(input2.value);
    let res;
    if (isNaN(valor1) || isNaN(valor2)) {
        alert("Error, por favor, ingrese números válidos en ambos campos.");
        return;
    }

    switch (operacion) {
        case "+":
            res = valor1 + valor2;
            break;
        case "-":
            res = valor1 - valor2;  
            break;
        case "*":
            res = valor1 * valor2;
            break;
        case "/":
            if (valor2 === 0) {
                alert("Error, No se puede dividir por cero.");
                return;
            }
            res = valor1 / valor2;
            break;
        default:
            resultado.textContent = "Operación no válida";
            return;
    }   

    resultado.textContent = `Resultado: ${res}`;
    // Opcional-> limpiar los inputs después de la operación
    //input1.value = "";
    //input2.value = "";
}

// asignar eventos a los botones
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const operacion = button.getAttribute("op");
        calcular(operacion);

    });
});

// evento para clear
clearButton.addEventListener("click", () => {
    input1.value = "";
    input2.value = "";
    resultado.textContent = "Resultado: ";
});

