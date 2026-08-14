const API_URL = "https://dummyjson.com/products";


/**
 *
 * @param {string} url - Dirección del recurso.
 * @param {object} opciones - Configuración de fetch.
 * @returns {Promise<object>} Respuesta convertida a JSON.
 */
export async function hacerPeticion(
    url,
    opciones = {}
) {

    const respuesta = await fetch(
        url,
        opciones
    );


    if (!respuesta.ok) {

        throw new Error(
            `Error HTTP: ${respuesta.status}`
        );

    }


    return await respuesta.json();
}


/**
 * Obtiene los productos.
 *
 * Método HTTP: GET
 *
 * @returns {Promise<Array>} Lista de productos.
 */
export async function obtenerProductos() {

    const datos = await hacerPeticion(
        `${API_URL}?limit=12`
    );


    return datos.products;
}


/**
 * Crea un producto.
 *
 * Método HTTP: POST
 *
 * @param {object} producto - Datos del producto.
 * @returns {Promise<object>} Producto creado.
 */
export async function crearProducto(
    producto
) {

    return await hacerPeticion(
        `${API_URL}/add`,
        {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(producto)

        }
    );
}


/**
 * Actualiza completamente un producto.
 *
 * Método HTTP: PUT
 *
 * @param {number} id - Identificador del producto.
 * @param {object} producto - Información completa.
 * @returns {Promise<object>} Producto actualizado.
 */
export async function actualizarProducto(
    id,
    producto
) {

    return await hacerPeticion(
        `${API_URL}/${id}`,
        {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(producto)

        }
    );
}


/**
 * Modifica parcialmente un producto.
 *
 * Método HTTP: PATCH
 *
 * @param {number} id - Identificador.
 * @param {object} cambios - Campos que serán modificados.
 * @returns {Promise<object>} Producto modificado.
 */
export async function modificarProducto(
    id,
    cambios
) {

    return await hacerPeticion(
        `${API_URL}/${id}`,
        {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(cambios)

        }
    );
}


/**
 * Elimina un producto.
 *
 * Método HTTP: DELETE
 *
 * @param {number} id - Identificador.
 * @returns {Promise<object>} Resultado de eliminación.
 */
export async function eliminarProducto(
    id
) {

    return await hacerPeticion(
        `${API_URL}/${id}`,
        {
            method: "DELETE"
        }
    );
}