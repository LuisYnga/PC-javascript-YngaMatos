const IGV = 0.18;
const DESCUENTO = 0.10;
const MONTO_MINIMO_DESCUENTO = 200;

const btnRegistrar = document.getElementById("btnRegistrar");
const resultado = document.getElementById("resultado");

function obtenerDatos() {
    const cliente = document.getElementById("cliente").value.trim();
    const producto = document.getElementById("producto").value.trim();
    const cantidad = document.getElementById("cantidad").value.trim();
    const precio = document.getElementById("precio").value.trim();

    return { cliente, producto, cantidad, precio };
}

function validarDatos(datos) {
    if (datos.cliente === "" || datos.producto === "" || datos.cantidad === "" || datos.precio === "") {
        throw new Error("Todos los campos son obligatorios.");
    }

    const cantidad = Number(datos.cantidad);
    const precio = Number(datos.precio);

    if (isNaN(cantidad) || cantidad <= 0) {
        throw new Error("La cantidad debe ser un número mayor que cero.");
    }

    if (isNaN(precio) || precio <= 0) {
        throw new Error("El precio unitario debe ser un número mayor que cero.");
    }

    return { cantidad, precio };
}

function calcularPedido(cantidad, precio) {
    const subtotal = cantidad * precio;
    const igv = subtotal * IGV;
    const total = subtotal + igv;
    let descuento = 0;

    if (total > MONTO_MINIMO_DESCUENTO) {
        descuento = total * DESCUENTO;
    } else {
        descuento = 0;
    }

    const totalPagar = total - descuento;

    return { subtotal, igv, total, descuento, totalPagar };
}

function redondear(valor) {
    return Number(valor.toFixed(2));
}

function mostrarResultado(pedido) {
    resultado.className = "ok";
    resultado.innerHTML = `
    <p><strong>Cliente:</strong> ${pedido.cliente}</p>
    <p><strong>Producto:</strong> ${pedido.producto}</p>
    <p><strong>Cantidad:</strong> ${pedido.cantidad}</p>
    <p><strong>Precio unitario:</strong> S/ ${pedido.precioUnitario.toFixed(2)}</p>
    <p><strong>Subtotal:</strong> S/ ${pedido.subtotal.toFixed(2)}</p>
    <p><strong>IGV (18%):</strong> S/ ${pedido.igv.toFixed(2)}</p>
    <p><strong>Total:</strong> S/ ${pedido.total.toFixed(2)}</p>
    <p><strong>Descuento (10%):</strong> S/ ${pedido.descuento.toFixed(2)}</p>
    <p><strong>Total a pagar:</strong> S/ ${pedido.totalPagar.toFixed(2)}</p>
  `;
}

function mostrarError(mensaje) {
    resultado.className = "error";
    resultado.textContent = mensaje;
}

function registrarPedido() {
    try {
        const datos = obtenerDatos();
        const { cantidad, precio } = validarDatos(datos);
        const calculo = calcularPedido(cantidad, precio);

        const pedido = {
            cliente: datos.cliente,
            producto: datos.producto,
            cantidad: cantidad,
            precioUnitario: redondear(precio),
            subtotal: redondear(calculo.subtotal),
            igv: redondear(calculo.igv),
            total: redondear(calculo.total),
            descuento: redondear(calculo.descuento),
            totalPagar: redondear(calculo.totalPagar)
        };

        mostrarResultado(pedido);
        console.log(JSON.stringify(pedido, null, 2));
    } catch (error) {
        mostrarError(error.message);
        console.error("Error al registrar el pedido:", error.message);
    }
}

btnRegistrar.addEventListener("click", registrarPedido);