// declaramos las variables necesarias

const lengthInput = document.getElementById('length');
const generateBtn = document.getElementById('generate');
const passwordInput = document.getElementById('password');
const clearBtn = document.getElementById('remove');

// función para generar la contraseña
function generatePassword() {
    const length = parseInt(lengthInput.value);
    if (isNaN(length) || length < 4 || length > 28) {
        alert('Por favor, ingresa una longitud válida entre 4 y 28.');
        return;
    }
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    passwordInput.value = password;
}

generateBtn.addEventListener("click", generatePassword);

// función para borrar la contraseña
clearBtn.addEventListener("click", () => {
    password.value = "";
});

