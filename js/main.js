
let productos = [
    {
        id: 1,
        nombre: "Corpiño",
        precio: 18500,
        stock: 10
    },
    {
        id: 2,
        nombre: "Body",
        precio: 25000,
        stock: 8
    },
    {
        id: 3,
        nombre: "Pijama",
        precio: 32000,
        stock: 5
    }
];



// Recuperamos los productos guardados en localStorage
const productosGuardados = localStorage.getItem("productos");

// Si existen productos guardados, los recuperamos
try {

    if (productosGuardados !== null) {
        productos = JSON.parse(productosGuardados);
    }

} catch (error) {

    console.error("Error al recuperar los productos:", error);

} finally {

    console.log("Finalizó la carga de productos.");

}

const listaProductos = document.getElementById("listaProductos");
const botonAgregar = document.getElementById("agregarProducto");
const botonVaciar = document.getElementById("vaciarProductos");

const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const inputBuscar = document.getElementById("buscar");
const inputNuevoStock = document.getElementById("nuevoStock");
const mensajePromo = document.getElementById("mensajePromo");

function renderProductos(lista) {

    listaProductos.innerHTML = "";

    lista.forEach((producto) => {

        // Desestructuramos las propiedades del producto
        const { id, nombre, precio, stock } = producto;

        // Usamos un operador ternario para indicar la disponibilidad
        const disponibilidad = stock > 0 ? "Disponible" : "Sin stock";

        listaProductos.innerHTML += `
            <div class="producto-card">
                <h3>${nombre}</h3>
                <p>Precio: $${precio}</p>
                <p>Stock: ${stock}</p>
                <p>Estado: ${disponibilidad}</p>
                <button onclick="modificarStock(${id})">Modificar stock</button>
                <button onclick="eliminarProducto(${id})">Eliminar</button>
            </div>
        `;
    });
}

function eliminarProducto(id) {
    const indice = productos.findIndex((producto) => producto.id === id);

    productos.splice(indice, 1);

    // Actualizamos localStorage después de eliminar
    localStorage.setItem("productos", JSON.stringify(productos));

    renderProductos(productos);

}

// Modificamos el stock de un producto
function modificarStock(id) {

    const productoEncontrado = productos.find(
        (producto) => producto.id === id
    );

    if (!productoEncontrado) {
    return;
}

    const nuevoStock = parseInt(inputNuevoStock.value);

    if (isNaN(nuevoStock) || nuevoStock < 0) {
    return;
}

    productoEncontrado.stock = nuevoStock;

    // Guardamos el stock modificado en localStorage
    localStorage.setItem("productos", JSON.stringify(productos));

    renderProductos(productos);

    inputNuevoStock.value = "";


}

// Vaciamos todos los productos y actualizamos localStorage
botonVaciar.addEventListener("click", () => {

    productos = [];

    localStorage.setItem("productos", JSON.stringify(productos));

    renderProductos(productos);
});


botonAgregar.addEventListener("click", () => {
    const nombre = inputNombre.value;
    const precio = parseInt(inputPrecio.value);
    const stock = parseInt(inputStock.value);

    if (nombre === "" || isNaN(precio) || isNaN(stock)) {
        return;
    }


    const nuevoId = Date.now();

    const nuevoProducto = {
    id: nuevoId,
    nombre: nombre,
    precio: precio,
    stock: stock

    };

    productos.push(nuevoProducto);

    // Guardamos el array actualizado en localStorage
    localStorage.setItem("productos", JSON.stringify(productos));

    renderProductos(productos);

    inputNombre.value = "";
    inputPrecio.value = "";
    inputStock.value = "";

});

inputBuscar.addEventListener("keyup", () => {
    const textoBuscado = inputBuscar.value.toLowerCase();

    const productosFiltrados = productos.filter((producto) =>
        producto.nombre.toLowerCase().includes(textoBuscado)
    );

    renderProductos(productosFiltrados);

});

renderProductos(productos);

// Mostramos una promoción unos segundos después de ingresar
setTimeout(() => {
    mensajePromo.innerHTML = "💗 Promo del día: 10% de descuento en compras superiores a $50.000";

}, 3000);


