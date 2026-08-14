/**
 * Formatea un precio como moneda colombiana.
 *
 * @param {number} precio - Valor del producto.
 * @returns {string} Precio formateado.
 */
export function formatearPrecio(
    precio
) {

    return new Intl.NumberFormat(
        "es-CO",
        {
            style: "currency",
            currency: "COP",
            maximumFractionDigits: 0
        }
    ).format(precio);

}


/**
 * Crea una tarjeta de producto.
 *
 * Se utiliza createElement y textContent
 * para evitar la interpretación de datos
 * externos como código HTML.
 *
 * @param {object} producto - Producto.
 * @param {object} eventos - Funciones de los botones.
 * @returns {HTMLElement} Tarjeta creada.
 */
export function crearTarjetaProducto(
    producto,
    eventos
) {

    const tarjeta =
        document.createElement("article");

    tarjeta.classList.add("producto");


    /* ================= IMAGEN ================= */

    const contenedorImagen =
        document.createElement("div");

    contenedorImagen.classList.add(
        "producto-imagen"
    );


    const imagen =
        document.createElement("img");

    imagen.src =
        producto.thumbnail ||
        "https://placehold.co/400x300?text=Producto";

    imagen.alt =
        producto.title || "Producto";


    contenedorImagen.appendChild(
        imagen
    );


    /* ================= CONTENIDO ================= */

    const contenido =
        document.createElement("div");

    contenido.classList.add(
        "producto-contenido"
    );


    const categoria =
        document.createElement("div");

    categoria.classList.add(
        "producto-categoria"
    );

    categoria.textContent =
        producto.category || "Tecnología";


    const titulo =
        document.createElement("h3");

    titulo.textContent =
        producto.title || "Producto sin nombre";


    const descripcion =
        document.createElement("p");

    descripcion.classList.add(
        "producto-descripcion"
    );

    descripcion.textContent =
        producto.description ||
        "Sin descripción disponible.";


    /* ================= INFORMACIÓN ================= */

    const informacion =
        document.createElement("div");

    informacion.classList.add(
        "producto-info"
    );


    const precio =
        document.createElement("span");

    precio.classList.add(
        "producto-precio"
    );

    precio.textContent =
        formatearPrecio(
            Number(producto.price) || 0
        );


    const marca =
        document.createElement("span");

    marca.classList.add(
        "producto-marca"
    );

    marca.textContent =
        producto.brand || "Sin marca";


    informacion.appendChild(
        precio
    );

    informacion.appendChild(
        marca
    );


    /* ================= ID ================= */

    const id =
        document.createElement("p");

    id.classList.add(
        "producto-id"
    );

    id.textContent =
        `ID del producto: ${producto.id}`;


    /* ================= BOTONES ================= */

    const botones =
        document.createElement("div");

    botones.classList.add(
        "botones"
    );


    const btnPut =
        document.createElement("button");

    btnPut.type = "button";

    btnPut.textContent = "PUT";

    btnPut.classList.add(
        "btn-producto-put"
    );


    btnPut.addEventListener(
        "click",
        () => {

            eventos.put(producto);

        }
    );


    const btnPatch =
        document.createElement("button");

    btnPatch.type = "button";

    btnPatch.textContent = "PATCH";

    btnPatch.classList.add(
        "btn-producto-patch"
    );


    btnPatch.addEventListener(
        "click",
        () => {

            eventos.patch(producto);

        }
    );


    const btnEliminar =
        document.createElement("button");

    btnEliminar.type = "button";

    btnEliminar.textContent =
        "Eliminar";

    btnEliminar.classList.add(
        "btn-eliminar"
    );


    btnEliminar.addEventListener(
        "click",
        () => {

            eventos.delete(producto);

        }
    );


    botones.appendChild(
        btnPut
    );

    botones.appendChild(
        btnPatch
    );

    botones.appendChild(
        btnEliminar
    );


    /* ================= ENSAMBLAR ================= */

    contenido.appendChild(
        categoria
    );

    contenido.appendChild(
        titulo
    );

    contenido.appendChild(
        descripcion
    );

    contenido.appendChild(
        informacion
    );

    contenido.appendChild(
        id
    );

    contenido.appendChild(
        botones
    );


    tarjeta.appendChild(
        contenedorImagen
    );

    tarjeta.appendChild(
        contenido
    );


    return tarjeta;
}


/**
 * Renderiza una lista de productos.
 *
 * @param {Array} productos - Productos.
 * @param {HTMLElement} contenedor - Contenedor.
 * @param {object} eventos - Eventos.
 */
export function renderizarProductos(
    productos,
    contenedor,
    eventos
) {

    contenedor.replaceChildren();


    productos.forEach(
        producto => {

            const tarjeta =
                crearTarjetaProducto(
                    producto,
                    eventos
                );


            contenedor.appendChild(
                tarjeta
            );

        }
    );

}


/**
 * Muestra mensajes al usuario.
 *
 * @param {HTMLElement} elemento - Elemento HTML.
 * @param {string} texto - Mensaje.
 * @param {string} tipo - info, exito o error.
 */
export function mostrarMensaje(
    elemento,
    texto,
    tipo = "info"
) {

    elemento.textContent =
        texto;

    elemento.className =
        `mensaje ${tipo}`;

}