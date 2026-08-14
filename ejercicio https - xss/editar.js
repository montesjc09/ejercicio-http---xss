import {
    actualizarProducto
} from "./api.js";


import {
    mostrarMensaje
} from "./render.js";


/* =====================================================
   ELEMENTOS
===================================================== */

const formulario =
    document.querySelector(
        "#formPut"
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
   PARÁMETROS URL
===================================================== */

/**
 * Obtiene un parámetro de la URL.
 *
 * @param {string} nombre - Nombre del parámetro.
 * @returns {string|null} Valor encontrado.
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
   PROCESAR PUT
===================================================== */

/**
 * Actualiza completamente un producto.
 *
 * Método HTTP: PUT
 *
 * @param {SubmitEvent} evento - Evento del formulario.
 */
async function procesarPUT(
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


    const marca =
        document
            .querySelector("#marca")
            .value
            .trim();


    const categoria =
        document
            .querySelector("#categoria")
            .value
            .trim();


    const descripcion =
        document
            .querySelector("#descripcion")
            .value
            .trim();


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
            "El nombre es obligatorio.",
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
            "El precio no es válido.",
            "error"
        );

        return;

    }


    /* ================= OBJETO COMPLETO ================= */

    const datos = {

        title: titulo,

        price: precio,

        brand: marca,

        category: categoria,

        description: descripcion

    };


    /* ================= PETICIÓN PUT ================= */

    try {

        const respuesta =
            await actualizarProducto(
                id,
                datos
            );


        mostrarMensaje(
            mensaje,
            "Producto actualizado correctamente mediante PUT.",
            "exito"
        );


        mostrarResultado(
            respuesta
        );


    } catch (error) {

        mostrarMensaje(
            mensaje,
            `No fue posible actualizar: ${error.message}`,
            "error"
        );

    }

}


/* =====================================================
   MOSTRAR RESPUESTA
===================================================== */

/**
 * Renderiza la respuesta del servidor de forma segura.
 *
 * @param {object} producto - Producto actualizado.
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
        "Producto actualizado";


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
        `Nombre: ${producto.title}`;


    const precio =
        document.createElement(
            "p"
        );


    precio.textContent =
        `Precio: $${producto.price}`;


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
   ID AUTOMÁTICO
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
    procesarPUT
);