import { calcularEnvio } from "./envio.js";
import { calcularDescuento } from "./descuentos.js";
import { esVIP } from "./vips.js";

// const calcularEnvio = require('./envio')
// const calcularDescuento = require('./descuentos')
// const esVip = require('./vips')

const nombreUsario = prompt('Hola! Cual es tu nombre?')
const precioCompra = Number(prompt('Ingresa el precio del articulo'))
const unidades = Number(prompt('Ingrese la cantidad de articulos a comprar'))
const totalDeCompra = precioCompra * unidades

const envio = calcularEnvio(unidades);
const descuento = calcularDescuento(totalDeCompra);
const usuarioVip = esVIP(unidades, totalDeCompra)

console.log(`Hola ${nombreUsario}!\nCosto de envio: \$${envio} \nTienes un descuento de: \$${descuento}\nNuevo total: \$${(totalDeCompra - descuento) + envio}`)