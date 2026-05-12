export function calcularEnvio(cantidad){
    if(cantidad < 3) {
        console.log("No se permiten compras menores a 3 productos");
        throw '';
    } else if (cantidad >= 3 && cantidad <= 10){
        console.log("Costo de envio: $15 USD");
        return 15
    } else {
        console.log("Envio gratis");
        return 0
    }
 
}

