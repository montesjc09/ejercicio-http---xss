import {
    modificarProducto
} from "./api.js";


import {
    mostrarMensaje
} from "./render.js";


/* =====================================================
   ELEMENTOS
===================================================== */

const formulario =
    document.querySelector(
        "#formPatch"
    );


const mensaje =
    document.querySelector(
        "#mensaje"
    );


const resultado =
    document.querySelector(
        "#resultado"
    );


/* =====================================================
   URL
===================================================== */

/**
 * Obtiene un parámetro de la URL.
 *
 * @param {string} nombre - Nombre del parámetro.
 * @returns {string|null} Valor.
 */
function obtenerParametro(
    nombre
) {

    const parametros =
        new URLSearchParams(
            window.location.search
        );


    return parametros.get(
        nombre
    );

}


/* =====================================================
   PATCH
===================================================== */

/**
 * Modifica parcialmente un producto.
 *
 * Método HTTP: PATCH
 *
 * @param {SubmitEvent} evento - Evento.
 */
async function procesarPATCH(
    evento
) {

    evento.preventDefault();


    const id =
        Number(
            document
                .querySelector("#id")
                .value
        );


    const titulo =
        document
            .querySelector("#titulo")
            .value
            .trim();


    const precio =
        Number(
            document
                .querySelector("#precio")
                .value
        );


    /* ================= VALIDACIONES ================= */

    if (!id || id < 1) {

        mostrarMensaje(
            mensaje,
            "El ID no es válido.",
            "error"
        );

        return;

    }


    if (titulo === "") {

        mostrarMensaje(
            mensaje,
            "Ingrese un nombre.",
            "error"
        );

        return;

    }


    if (
        Number.isNaN(precio) ||
        precio < 0
    ) {

        mostrarMensaje(
            mensaje,
            "Ingrese un precio válido.",
            "error"
        );

        return;

    }


    /* ================= DATOS PARCIALES ================= */

    const cambios = {

        title: titulo,

        price: precio

    };


    /* ================= PETICIÓN ================= */

    try {

        const respuesta =
            await modificarProducto(
                id,
                cambios
            );


        mostrarMensaje(
            mensaje,
            "Producto modificado correctamente mediante PATCH.",
            "exito"
        );


        mostrarResultado(
            respuesta
        );


    } catch (error) {

        mostrarMensaje(
            mensaje,
            `No fue posible modificar el producto: ${error.message}`,
            "error"
        );

    }

}


/* =====================================================
   RESULTADO
===================================================== */

/**
 * Muestra la respuesta de forma segura.
 *
 * @param {object} producto - Producto modificado.
 */
function mostrarResultado(
    producto
) {

    resultado.replaceChildren();


    const tarjeta =
        document.createElement(
            "div"
        );


    tarjeta.classList.add(
        "resultado-card"
    );


    const titulo =
        document.createElement(
            "h3"
        );


    titulo.textContent =
        "Actualización parcial realizada";


    const id =
        document.createElement(
            "p"
        );


    id.textContent =
        `ID: ${producto.id}`;


    const nombre =
        document.createElement(
            "p"
        );


    nombre.textContent =
        `Nuevo nombre: ${producto.title}`;


    const precio =
        document.createElement(
            "p"
        );


    precio.textContent =
        `Nuevo precio: $${producto.price}`;


    tarjeta.appendChild(
        titulo
    );

    tarjeta.appendChild(
        id
    );

    tarjeta.appendChild(
        nombre
    );

    tarjeta.appendChild(
        precio
    );


    resultado.appendChild(
        tarjeta
    );

}


/* =====================================================
   ID DE LA URL
===================================================== */

const idURL =
    obtenerParametro(
        "id"
    );


if (idURL) {

    document.querySelector(
        "#id"
    ).value =
        idURL;

}


formulario.addEventListener(
    "submit",
    procesarPATCH
);