export function esVIP(cantidad,total) {
        if(cantidad > 20 && total > 1000)
    {
        console.log("Eres un cliente VIP!");
        return true;
    
    } else {
        console.log("No eres nivel VIP");
        return false;
    }

     
}