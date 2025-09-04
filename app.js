
function ValidarRegistro() {
  var nombre   = document.getElementById("nombre")   ? document.getElementById("nombre").value.trim()   : "";
  var correo   = document.getElementById("correo")   ? document.getElementById("correo").value.trim()   : "";
  var telefono = document.getElementById("telefono") ? document.getElementById("telefono").value.trim() : "";
  var pass     = document.getElementById("password") ? document.getElementById("password").value        : "";
  var confirm  = document.getElementById("confirm")  ? document.getElementById("confirm").value         : "";

  var errores = [];

  // Nombre
  if (nombre === "") {
    errores.push("El campo \"Nombre\" está vacío.");
  } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$/.test(nombre)) {
    errores.push("El campo \"Nombre\" debe contener solo letras y espacios.");
  } else if (nombre.length > 50) {
    errores.push("El campo \"Nombre\" no puede superar los 50 caracteres.");
  }


  var regexCorreoDuoc = /^[^\\s@]+@duoc\\.cl$/i;
  if (correo === "") {
    errores.push("El campo \"Correo\" está vacío.");
  } else if (!regexCorreoDuoc.test(correo)) {
    errores.push("El correo debe ser válido y terminar en @duoc.cl.");
  }


  if (pass === "") {
    errores.push("La contraseña está vacía.");
  } else {
    if (pass.length < 8) errores.push("La contraseña debe tener al menos 8 caracteres.");
    if (!/[A-Z]/.test(pass)) errores.push("La contraseña debe incluir una letra mayúscula.");
    if (!/[a-z]/.test(pass)) errores.push("La contraseña debe incluir una letra minúscula.");
    if (!/\\d/.test(pass)) errores.push("La contraseña debe incluir un número.");
    if (!/[^A-Za-z0-9]/.test(pass)) errores.push("La contraseña debe incluir un carácter especial.");
  }


  if (confirm !== pass) {
    errores.push("Las contraseñas no coinciden.");
  }


  var mascotas = document.querySelectorAll(".pet-row");
  if (mascotas.length === 0) {
    errores.push("Debes añadir al menos una mascota.");
  } else {
    mascotas.forEach(function(row, i) {
      var tipo = row.querySelector(".pet-tipo").value;
      var nombreMascota = row.querySelector(".pet-nombre").value.trim();
      if (tipo === "") {
        errores.push("La mascota #" + (i+1) + " no tiene tipo seleccionado.");
      }
      if (nombreMascota === "" || nombreMascota.length > 50) {
        errores.push("La mascota #" + (i+1) + " debe tener un nombre válido (máx. 50).");
      }
    });
  }

  if (errores.length > 0) {
    alert("Por favor corrige:\n- " + errores.join("\n- "));
    return false;
  }

  var usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
  usuarios.push({
    nombre: nombre,
    correo: correo,
    telefono: telefono,
    password: pass
  });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("¡Registro exitoso!");
  return true;
}


function ValidarLogin() {
  var correo = document.getElementById("loginCorreo") ? document.getElementById("loginCorreo").value.trim() : "";
  var pass   = document.getElementById("loginPass")   ? document.getElementById("loginPass").value : "";

  var errores = [];

  if (correo === "") {
    errores.push("El campo \"Correo\" está vacío.");
  }
  if (pass === "") {
    errores.push("El campo \"Contraseña\" está vacío.");
  }

  if (errores.length > 0) {
    alert("Por favor corrige:\n- " + errores.join("\n- "));
    return false;
  }

  var usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
  var usuario = usuarios.find(u => u.correo.toLowerCase() === correo.toLowerCase());

  if (!usuario) {
    alert("Usuario no encontrado.");
    return false;
  }
  if (usuario.password !== pass) {
    alert("Contraseña incorrecta.");
    return false;
  }

  alert("¡Bienvenido/a " + usuario.nombre + "!");
  return true;
}


function AgregarMascota() {
  var container = document.getElementById("petsContainer");
  if (!container) return;

  var html = `
    <div class="pet-row border rounded p-2 mb-2">
      <select class="form-select pet-tipo mb-1">
        <option value="">Tipo...</option>
        <option value="Perro">Perro</option>
        <option value="Gato">Gato</option>
        <option value="Ave">Ave</option>
        <option value="Otro">Otro</option>
      </select>
      <input class="form-control pet-nombre mb-1" type="text" placeholder="Nombre mascota" maxlength="50" />
      <button type="button" class="btn btn-sm btn-outline-danger" onclick="this.parentElement.remove()">Quitar</button>
    </div>
  `;
  container.insertAdjacentHTML("beforeend", html);
}
