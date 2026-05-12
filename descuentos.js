export function calcularDescuento(total){
    if (total < 200) {
        let faltante = 200 - total;
        console.log('Falta $' + faltante + ' para aplicar promocion');
        return 0
    } else if 
        (total >= 200 && total <= 500) {
            console.log("Descuento del 5% aplicado: $" + (total * 0.05).toFixed(2));
            return (total * 0.05).toFixed(2);
        } else if (total > 500) {
            console.log("Descuento del 12% ya aplicado: $" + (total * 0.12).toFixed(2));
            return (total * 0.12).toFixed(2)
        }

    }

