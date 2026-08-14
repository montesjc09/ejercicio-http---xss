import {
    crearProducto
} from "./api.js";


import {
    mostrarMensaje
} from "./render.js";


/* =====================================================
   ELEMENTOS
===================================================== */

const formulario =
    document.querySelector(
        "#formCrear"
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
   FORMULARIO
===================================================== */

/**
 * Procesa el formulario y crea un producto.
 *
 * Método HTTP: POST
 *
 * @param {SubmitEvent} evento - Evento del formulario.
 */
async function procesarFormulario(
    evento
) {

    evento.preventDefault();


    /* ================= OBTENER DATOS ================= */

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


    const categoria =
        document
            .querySelector("#categoria")
            .value
            .trim();


    const marca =
        document
            .querySelector("#marca")
            .value
            .trim();


    const descripcion =
        document
            .querySelector("#descripcion")
            .value
            .trim();


    /* ================= VALIDACIONES ================= */

    if (titulo === "") {

        mostrarMensaje(
            mensaje,
            "El nombre del producto es obligatorio.",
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


    if (categoria === "") {

        mostrarMensaje(
            mensaje,
            "Seleccione una categoría.",
            "error"
        );

        return;

    }


    if (marca === "") {

        mostrarMensaje(
            mensaje,
            "La marca es obligatoria.",
            "error"
        );

        return;

    }


    if (descripcion === "") {

        mostrarMensaje(
            mensaje,
            "La descripción es obligatoria.",
            "error"
        );

        return;

    }


    /* ================= OBJETO ================= */

    const datos = {

        title: titulo,

        price: precio,

        category: categoria,

        brand: marca,

        description: descripcion,

        thumbnail:
            "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"

    };


    /* ================= PETICIÓN POST ================= */

    try {

        const productoCreado =
            await crearProducto(
                datos
            );


        mostrarMensaje(
            mensaje,
            "Producto creado correctamente mediante POST.",
            "exito"
        );


        mostrarResultado(
            productoCreado
        );


        formulario.reset();


    } catch (error) {

        mostrarMensaje(
            mensaje,
            `No fue posible crear el producto: ${error.message}`,
            "error"
        );

    }

}


/* =====================================================
   RESULTADO
===================================================== */

/**
 * Muestra la respuesta del servidor.
 *
 * @param {object} producto - Producto creado.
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
        "Respuesta del servidor";


    const id =
        document.createElement(
            "p"
        );


    id.textContent =
        `ID generado: ${producto.id}`;


    const nombre =
        document.createElement(
            "p"
        );


    nombre.textContent =
        `Producto: ${producto.title}`;


    tarjeta.appendChild(
        titulo
    );


    tarjeta.appendChild(
        id
    );


    tarjeta.appendChild(
        nombre
    );


    resultado.appendChild(
        tarjeta
    );

}


formulario.addEventListener(
    "submit",
    procesarFormulario
);