import {
    obtenerProductos,
    eliminarProducto
} from "./api.js";


import {
    renderizarProductos,
    mostrarMensaje
} from "./render.js";


/* =====================================================
   ELEMENTOS DEL DOM
===================================================== */

const btnCargar =
    document.querySelector(
        "#btnCargar"
    );


const listaProductos =
    document.querySelector(
        "#listaProductos"
    );


const mensaje =
    document.querySelector(
        "#mensaje"
    );


const contador =
    document.querySelector(
        "#contador"
    );


/*
 * Array local para mantener el estado
 * de los productos durante la sesión.
 */
let productosActuales = [];


/* =====================================================
   CARGAR PRODUCTOS
===================================================== */

/**
 * Consulta los productos utilizando GET.
 */
async function cargarProductos() {

    mostrarMensaje(
        mensaje,
        "Consultando productos al servidor...",
        "info"
    );


    try {

        productosActuales =
            await obtenerProductos();


        renderizarProductos(
            productosActuales,
            listaProductos,
            {
                put: abrirPUT,
                patch: abrirPATCH,
                delete: eliminar
            }
        );


        actualizarContador();


        mostrarMensaje(
            mensaje,
            "Productos cargados correctamente mediante GET.",
            "exito"
        );


    } catch (error) {

        mostrarMensaje(
            mensaje,
            `No fue posible cargar los productos: ${error.message}`,
            "error"
        );

    }

}


/* =====================================================
   CONTADOR
===================================================== */

/**
 * Actualiza la cantidad de productos mostrados.
 */
function actualizarContador() {

    const cantidad =
        productosActuales.length;


    contador.textContent =
        `${cantidad} ${
            cantidad === 1
                ? "producto"
                : "productos"
        }`;

}


/* =====================================================
   PUT
===================================================== */

/**
 * Lleva al usuario a la página de PUT.
 *
 * @param {object} producto - Producto seleccionado.
 */
function abrirPUT(
    producto
) {

    window.location.href =
        `./editar.html?id=${producto.id}`;

}


/* =====================================================
   PATCH
===================================================== */

/**
 * Lleva al usuario a la página de PATCH.
 *
 * @param {object} producto - Producto seleccionado.
 */
function abrirPATCH(
    producto
) {

    window.location.href =
        `./patch.html?id=${producto.id}`;

}


/* =====================================================
   DELETE
===================================================== */

/**
 * Elimina un producto utilizando DELETE.
 *
 * @param {object} producto - Producto seleccionado.
 */
async function eliminar(
    producto
) {

    const confirmar =
        window.confirm(
            `¿Está seguro de eliminar "${producto.title}"?`
        );


    if (!confirmar) {

        return;

    }


    try {

        await eliminarProducto(
            producto.id
        );


        /*
         * Actualizamos la lista local.
         * Esto hace que el producto desaparezca
         * inmediatamente de la interfaz.
         */
        productosActuales =
            productosActuales.filter(
                item =>
                    item.id !== producto.id
            );


        renderizarProductos(
            productosActuales,
            listaProductos,
            {
                put: abrirPUT,
                patch: abrirPATCH,
                delete: eliminar
            }
        );


        actualizarContador();


        mostrarMensaje(
            mensaje,
            "Producto eliminado correctamente mediante DELETE.",
            "exito"
        );


    } catch (error) {

        mostrarMensaje(
            mensaje,
            `No fue posible eliminar el producto: ${error.message}`,
            "error"
        );

    }

}


/* =====================================================
   EVENTO BOTÓN
===================================================== */

btnCargar.addEventListener(
    "click",
    cargarProductos
);


/* =====================================================
   CARGA AUTOMÁTICA
===================================================== */

cargarProductos();