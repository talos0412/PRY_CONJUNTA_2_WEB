
var productos = [
    {
        nombre: "Leche",
        precio: 1,
        categoria: "Lácteos"
    },
    {
        nombre: "Vino",
        precio: 4,
        categoria: "Licor"
    },
    {
        nombre: "Queso",
        precio: 2,
        categoria: "Lácteos"
    },
    {
        nombre: "Queso",
        precio: 2,
        categoria: "Lácteos"
    }
];

var tbodyProductos = document.getElementById("tbody_productos");


function mostrarProductos() {

    tbodyProductos.innerHTML = "";
    
    productos.forEach((producto) => {
        var fila = `
            <tr>
                <td>${producto.nombre}</td>
                <td>$${producto.precio.toFixed(2)}</td>
                <td>${producto.categoria}</td>
            </tr>
        `;
        
        tbodyProductos.innerHTML += fila;
    });
}


function calcularTotal() {
    var total = 0;

    productos.forEach((producto) => {
        total += producto.precio;
    });
    
    var totalCalculo = document.getElementById("totalCalculo");
    
    totalCalculo.innerHTML = total;
    
}

btnCalcularTotal.addEventListener("click", function() {
        calcularTotal()});

mostrarProductos()