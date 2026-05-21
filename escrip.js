// ======================================
// 🌸 FLORAAROMA - JAVASCRIPT MEJORADO
// ======================================


// ===== MENSAJE DE BIENVENIDA =====

function mensajeCompra() {

    Swal.fire({
        title: "🌸 Bienvenido a FloraAroma",
        text: "Descubre nuestros perfumes exclusivos",
        icon: "success",
        confirmButtonText: "Ver Productos",
        background: "#fffaf7",
        confirmButtonColor: "#c46b8c"
    });

}


// ===== FUNCIÓN COMPRAR =====

function comprar(producto) {

    Swal.fire({
        title: "🛒 Producto Agregado",
        html: `
            <h2 style="color:#c46b8c;">
                ${producto}
            </h2>

            <p>
                Se agregó correctamente al carrito.
            </p>
        `,
        icon: "success",
        confirmButtonText: "Seguir Comprando",
        confirmButtonColor: "#c46b8c",
        showCancelButton: true,
        cancelButtonText: "Cerrar"
    });

}


// ===== FORMULARIO CONTACTO =====

function enviarMensaje() {

    let nombre = document.querySelector("input[type='text']").value.trim();

    let correo = document.querySelector("input[type='email']").value.trim();

    let mensaje = document.querySelector("textarea").value.trim();

    // VALIDAR CAMPOS VACÍOS
    if (nombre === "" || correo === "" || mensaje === "") {

        Swal.fire({
            title: "⚠ Error",
            text: "Complete todos los campos",
            icon: "warning",
            confirmButtonColor: "#c46b8c"
        });

        return;
    }

    // VALIDAR CORREO
    if (!correo.includes("@")) {

        Swal.fire({
            title: "📧 Correo inválido",
            text: "Ingrese un correo válido",
            icon: "error",
            confirmButtonColor: "#c46b8c"
        });

        return;
    }

    // MENSAJE EXITOSO
    Swal.fire({
        title: "✅ Mensaje Enviado",
        html: `
            <p>
                Gracias <b>${nombre}</b>
            </p>

            <p>
                Te responderemos pronto.
            </p>
        `,
        icon: "success",
        confirmButtonColor: "#c46b8c"
    });

    // LIMPIAR CAMPOS
    document.querySelector("input[type='text']").value = "";

    document.querySelector("input[type='email']").value = "";

    document.querySelector("textarea").value = "";

}


// ===== CARGA DE PÁGINA =====

window.addEventListener("load", () => {

    Swal.fire({
        title: "✨ FloraAroma",
        text: "Página cargada correctamente",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
        background: "#fffaf7"
    });

});


// ===== CONTADOR DE VISITAS =====

let visitas = localStorage.getItem("visitas");

if (visitas == null) {

    visitas = 1;

} else {

    visitas = parseInt(visitas) + 1;

}

localStorage.setItem("visitas", visitas);

console.log("Número de visitas: " + visitas);


// ===== MOSTRAR VISITAS EN PANTALLA =====

let contador = document.getElementById("contadorVisitas");

if (contador) {

    contador.innerHTML = `
        👀 Visitas: ${visitas}
    `;
}


// ===== RELOJ DIGITAL =====

function actualizarHora() {

    let fecha = new Date();

    let hora = fecha.toLocaleTimeString();

    let reloj = document.getElementById("reloj");

    if (reloj) {

        reloj.innerHTML = `
            🕒 ${hora}
        `;
    }

}

// ACTUALIZAR CADA SEGUNDO
setInterval(actualizarHora, 1000);


// ===== BOTÓN VOLVER ARRIBA =====

const botonArriba = document.getElementById("btnArriba");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        botonArriba.classList.add("mostrar");

    } else {

        botonArriba.classList.remove("mostrar");

    }

});


// FUNCIÓN SUBIR
function volverArriba() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ===== EFECTO ANIMACIÓN PRODUCTOS =====

const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "scale(1.05)";

        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "scale(1)";

    });

});