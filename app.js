function ValidarRegistro(event) {
    // Previene que el formulario se envíe automáticamente
    event.preventDefault();

    // Limpia los mensajes de error previos
    document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    document.querySelectorAll('.invalid-feedback').forEach(el => el.textContent = '');
    document.getElementById('alertaOk').classList.add('is-hidden');
    document.getElementById('alertaError').classList.add('is-hidden');
    document.getElementById('err-pets-general').innerHTML = '';

    let errores = [];

    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("correo");
    const telefonoInput = document.getElementById("telefono");
    const passwordInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirm");

    // Validar Nombre
    if (nombreInput.value.trim() === "") {
        errores.push("El campo \"Nombre\" está vacío.");
        nombreInput.classList.add("is-invalid");
        document.getElementById("err-nombre").textContent = "El campo \"Nombre\" está vacío.";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombreInput.value.trim())) {
        errores.push("El campo \"Nombre\" debe contener solo letras y espacios.");
        nombreInput.classList.add("is-invalid");
        document.getElementById("err-nombre").textContent = "Debe contener solo letras y espacios.";
    } else if (nombreInput.value.trim().length > 50) {
        errores.push("El campo \"Nombre\" no puede superar los 50 caracteres.");
        nombreInput.classList.add("is-invalid");
        document.getElementById("err-nombre").textContent = "No puede superar los 50 caracteres.";
    }

    // Validar Correo
    const regexCorreoDuoc = /^[^\s@]+@duoc\.cl$/i;
    if (correoInput.value.trim() === "") {
        errores.push("El campo \"Correo\" está vacío.");
        correoInput.classList.add("is-invalid");
        document.getElementById("err-correo").textContent = "El campo \"Correo\" está vacío.";
    } else if (!regexCorreoDuoc.test(correoInput.value.trim())) {
        errores.push("El correo debe ser válido y terminar en @duoc.cl.");
        correoInput.classList.add("is-invalid");
        document.getElementById("err-correo").textContent = "El correo debe ser válido y terminar en @duoc.cl.";
    }

    // Validar Contraseña
    let passwordErrors = [];
    if (passwordInput.value === "") {
        passwordErrors.push("La contraseña está vacía.");
    } else {
        if (passwordInput.value.length < 8) passwordErrors.push("La contraseña debe tener al menos 8 caracteres.");
        if (!/[A-Z]/.test(passwordInput.value)) passwordErrors.push("La contraseña debe incluir una letra mayúscula.");
        if (!/[a-z]/.test(passwordInput.value)) passwordErrors.push("La contraseña debe incluir una letra minúscula.");
        if (!/\d/.test(passwordInput.value)) passwordErrors.push("La contraseña debe incluir un número.");
        if (!/[^A-Za-z0-9]/.test(passwordInput.value)) passwordErrors.push("La contraseña debe incluir un carácter especial.");
    }
    if (passwordErrors.length > 0) {
        errores = errores.concat(passwordErrors);
        passwordInput.classList.add("is-invalid");
        document.getElementById("err-password").textContent = passwordErrors.join(" ");
    }
    
    // Validar Confirmación de Contraseña
    if (confirmInput.value !== passwordInput.value) {
        errores.push("Las contraseñas no coinciden.");
        confirmInput.classList.add("is-invalid");
        document.getElementById("err-confirm").textContent = "Las contraseñas no coinciden.";
    }

    // Validar Mascotas
    const mascotas = document.querySelectorAll(".pet-row");
    let mascotasData = []; // Nuevo array para guardar los datos de las mascotas
    if (mascotas.length === 0) {
        errores.push("Debes añadir al menos una mascota.");
        document.getElementById("err-pets").classList.remove("is-hidden");
    } else {
        document.getElementById("err-pets").classList.add("is-hidden");
        mascotas.forEach(function(row, i) {
            const tipo = row.querySelector(".pet-tipo");
            const nombreMascota = row.querySelector(".pet-nombre");
            if (tipo.value === "") {
                errores.push(`La mascota #${i+1} no tiene tipo seleccionado.`);
                tipo.classList.add("is-invalid");
            } else {
                tipo.classList.remove("is-invalid");
            }
            if (nombreMascota.value.trim() === "" || nombreMascota.value.trim().length > 50) {
                errores.push(`La mascota #${i+1} debe tener un nombre válido (máx. 50).`);
                nombreMascota.classList.add("is-invalid");
            } else {
                nombreMascota.classList.remove("is-invalid");
            }

            // Si los campos de la mascota son válidos, los agrega al array de datos
            if (tipo.value !== "" && nombreMascota.value.trim() !== "" && nombreMascota.value.trim().length <= 50) {
                mascotasData.push({
                    tipo: tipo.value,
                    nombre: nombreMascota.value.trim()
                });
            }
        });
    }

    if (errores.length > 0) {
        const errorList = errores.map(err => `<li>${err}</li>`).join('');
        document.getElementById('alertaError').innerHTML = `<p>Por favor, corrige los siguientes errores:</p><ul>${errorList}</ul>`;
        document.getElementById('alertaError').classList.remove('is-hidden');
        return false;
    }

    // Si todo está correcto, procesa el registro
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const nuevoUsuario = {
        nombre: nombreInput.value.trim(),
        correo: correoInput.value.trim(),
        password: passwordInput.value,
        mascotas: mascotasData
    };
    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Muestra los datos en un mensaje de éxito
    let mensajeMascotas = "";
    if (mascotasData.length > 0) {
        mensajeMascotas = "\n\nMascotas:\n";
        mascotasData.forEach(mascota => {
            mensajeMascotas += `- ${mascota.nombre} (${mascota.tipo})\n`;
        });
    }
    
    //alert(`¡Registro exitoso!\n\nNombre: ${nuevoUsuario.nombre}\nCorreo: ${nuevoUsuario.correo}${mensajeMascotas}`);

      const formulario = document.getElementById("formRegistro");
  const formData = new FormData(formulario);
  const urlParam = new URLSearchParams(formData);
  const queryString = urlParam.toString();
  alert(queryString)
    return true;
}

function ValidarLogin() {
    const correo = document.getElementById("loginCorreo") ? document.getElementById("loginCorreo").value.trim() : "";
    const pass = document.getElementById("loginPass") ? document.getElementById("loginPass").value : "";

    let errores = [];
    const correoInput = document.getElementById("loginCorreo");
    const passInput = document.getElementById("loginPass");

    if (correo === "") {
        errores.push("El campo \"Correo\" está vacío.");
        correoInput.classList.add("is-invalid");
    } else {
        correoInput.classList.remove("is-invalid");
    }
    
    if (pass === "") {
        errores.push("El campo \"Contraseña\" está vacío.");
        passInput.classList.add("is-invalid");
    } else {
        passInput.classList.remove("is-invalid");
    }

    if (errores.length > 0) {
        document.getElementById("alertaError").classList.remove("is-hidden");
        document.getElementById("alertaError").innerHTML = "<ul>" + errores.map(err => `<li>${err}</li>`).join('') + "</ul>";
        return false;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const usuario = usuarios.find(u => u.correo.toLowerCase() === correo.toLowerCase());

    if (!usuario) {
        document.getElementById("alertaError").classList.remove("is-hidden");
        document.getElementById("alertaError").innerHTML = "Usuario no encontrado.";
        return false;
    }
    if (usuario.password !== pass) {
        document.getElementById("alertaError").classList.remove("is-hidden");
        document.getElementById("alertaError").innerHTML = "Contraseña incorrecta.";
        return false;
    }

    document.getElementById("alertaOk").classList.remove("is-hidden");
    document.getElementById("alertaOk").innerHTML = "¡Bienvenido/a " + usuario.nombre + "!";
    return true;
}

function AgregarMascota() {
    const container = document.getElementById("petsContainer");
    if (!container) return;
    const template = document.getElementById("petTemplate");
    const clone = template.content.cloneNode(true);
    container.appendChild(clone);
}

// Event listener para el formulario de registro
document.getElementById("formRegistro").addEventListener("submit", ValidarRegistro);
