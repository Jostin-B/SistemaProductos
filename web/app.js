const loginForm = document.getElementById("loginForm");
const registroForm = document.getElementById("registroForm");
const productoForm = document.getElementById("productoForm");

function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem("usuarios") || "[]");
}

if (registroForm) {
    registroForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const usuario = document.getElementById("nuevoUsuario").value.trim();
        const contrasena = document.getElementById("nuevaContrasena").value;
        const confirmar = document.getElementById("confirmarContrasena").value;
        const mensaje = document.getElementById("mensajeRegistro");

        mensaje.className = "error";

        if (!usuario || !contrasena.trim() || !confirmar.trim()) {
            mensaje.textContent = "Complete todos los campos";
            return;
        }

        if (usuario.length > 30 || contrasena.length > 30) {
            mensaje.textContent = "No puede superar los 30 caracteres";
            return;
        }

        if (contrasena.length < 4) {
            mensaje.textContent = "La contraseña debe tener al menos 4 caracteres";
            return;
        }

        if (contrasena !== confirmar) {
            mensaje.textContent = "Las contraseñas no coinciden";
            return;
        }

        const usuarios = obtenerUsuarios();

        if (usuario === "admin" || usuarios.some(u => u.usuario === usuario)) {
            mensaje.textContent = "El usuario ya existe";
            return;
        }

        usuarios.push({
            usuario: usuario,
            contrasena: contrasena
        });

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        sessionStorage.setItem("registroExitoso", "true");

        window.location.href = "index.html";
    });
}

if (loginForm) {
    const mensaje = document.getElementById("mensaje");

    if (sessionStorage.getItem("registroExitoso") === "true") {
        mensaje.className = "exito";
        mensaje.textContent = "Cuenta creada correctamente";

        sessionStorage.removeItem("registroExitoso");
    }

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const usuario = document.getElementById("usuario").value.trim();
        const contrasena = document.getElementById("contrasena").value;

        mensaje.className = "error";

        if (!usuario || !contrasena.trim()) {
            mensaje.textContent = "Complete todos los campos";
            return;
        }

        const usuarios = obtenerUsuarios();

        const usuarioValido = usuarios.some(u =>
            u.usuario === usuario && u.contrasena === contrasena
        );

        if ((usuario === "admin" && contrasena === "1234") || usuarioValido) {
            sessionStorage.setItem("sesion", "activa");
            window.location.href = "productos.html";
        } else {
            mensaje.textContent = "Usuario o contraseña incorrectos";
        }
    });
}

document.querySelectorAll("form").forEach(form => {
    const campos = Array.from(
        form.querySelectorAll(
            'input[type="text"], input[type="password"], input[type="number"]'
        )
    );

    campos.forEach((campo, indice) => {
        campo.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();

                if (indice < campos.length - 1) {
                    campos[indice + 1].focus();
                } else {
                    form.requestSubmit();
                }
            }
        });
    });
});

if (productoForm) {
    if (sessionStorage.getItem("sesion") !== "activa") {
        window.location.replace("index.html");
    } else {
        iniciarProductos();
    }
}

function iniciarProductos() {
    let productos = JSON.parse(
        localStorage.getItem("productos") || "[]"
    );

    const tabla = document.getElementById("tablaProductos");
    const buscar = document.getElementById("buscar");
    const mensaje = document.getElementById("mensajeProducto");
    const mensajeLista = document.getElementById("mensajeLista");

    function guardarDatos() {
        localStorage.setItem("productos", JSON.stringify(productos));
    }

    function mostrarProductos() {
        tabla.innerHTML = "";

        const termino = buscar.value.trim().toLowerCase();

        const resultados = productos.filter(producto =>
            producto.nombre.toLowerCase().includes(termino)
        );

        mensajeLista.textContent = resultados.length === 0
            ? "No se encontraron productos"
            : "";

        resultados.forEach(producto => {
            const fila = document.createElement("tr");

            const valores = [
                producto.id,
                producto.nombre,
                producto.precio.toFixed(2),
                producto.cantidad
            ];

            valores.forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            const acciones = document.createElement("td");
            acciones.className = "acciones";

            const editar = document.createElement("button");
            editar.textContent = "Editar";
            editar.className = "amarillo";

            editar.addEventListener("click", () => {
                editarProducto(producto.id);
            });

            const eliminar = document.createElement("button");
            eliminar.textContent = "Eliminar";
            eliminar.className = "rojo";

            eliminar.addEventListener("click", () => {
                eliminarProducto(producto.id);
            });

            acciones.appendChild(editar);
            acciones.appendChild(eliminar);
            fila.appendChild(acciones);
            tabla.appendChild(fila);
        });
    }

    productoForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const id = document.getElementById("productoId").value;
        const nombre = document.getElementById("nombre").value.trim();
        const precioTexto = document.getElementById("precio").value;
        const cantidadTexto = document.getElementById("cantidad").value;

        const precio = Number(precioTexto);
        const cantidad = Number(cantidadTexto);

        mensaje.className = "error";

        if (!nombre || precioTexto === "" || cantidadTexto === "") {
            mensaje.textContent = "Complete todos los campos";
            return;
        }

        if (nombre.length > 50) {
            mensaje.textContent = "El nombre no puede superar 50 caracteres";
            return;
        }

        if (!Number.isFinite(precio) || precio < 1 || precio > 100000) {
            mensaje.textContent = "El precio debe estar entre 1 y 100000";
            return;
        }

        if (!Number.isInteger(cantidad) || cantidad < 0 || cantidad > 1000) {
            mensaje.textContent = "La cantidad debe ser un entero entre 0 y 1000";
            return;
        }

        if (id) {
            const producto = productos.find(p => p.id === Number(id));

            if (!producto) {
                mensaje.textContent = "Producto no encontrado";
                return;
            }

            producto.nombre = nombre;
            producto.precio = precio;
            producto.cantidad = cantidad;

            mensaje.textContent = "Producto actualizado correctamente";
        } else {
            const nuevoId = productos.length === 0
                ? 1
                : Math.max(...productos.map(p => p.id)) + 1;

            productos.push({
                id: nuevoId,
                nombre: nombre,
                precio: precio,
                cantidad: cantidad
            });

            mensaje.textContent = "Producto registrado correctamente";
        }

        mensaje.className = "exito";

        guardarDatos();
        limpiarFormulario();

        buscar.value = "";

        mostrarProductos();
    });

    function editarProducto(id) {
        const producto = productos.find(p => p.id === id);

        if (!producto) return;

        document.getElementById("productoId").value = producto.id;
        document.getElementById("nombre").value = producto.nombre;
        document.getElementById("precio").value = producto.precio;
        document.getElementById("cantidad").value = producto.cantidad;

        document.getElementById("tituloFormulario").textContent =
            "Editar producto";

        document.getElementById("btnGuardar").textContent =
            "Actualizar";

        mensaje.textContent = "";

        document.getElementById("nombre").focus();
    }

    function eliminarProducto(id) {
        if (!confirm("¿Desea eliminar este producto?")) {
            return;
        }

        productos = productos.filter(p => p.id !== id);

        guardarDatos();
        limpiarFormulario();
        mostrarProductos();

        mensaje.className = "exito";
        mensaje.textContent = "Producto eliminado correctamente";
    }

    function limpiarFormulario() {
        productoForm.reset();

        document.getElementById("productoId").value = "";

        document.getElementById("tituloFormulario").textContent =
            "Registrar producto";

        document.getElementById("btnGuardar").textContent =
            "Guardar";
    }

    document.getElementById("btnCancelar").addEventListener("click", () => {
        limpiarFormulario();
        mensaje.textContent = "";
    });

    buscar.addEventListener("input", mostrarProductos);

    document.getElementById("btnSalir").addEventListener("click", () => {
        sessionStorage.removeItem("sesion");
        window.location.href = "index.html";
    });

    mostrarProductos();
}