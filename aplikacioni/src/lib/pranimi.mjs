export function pranoKerkesen(udhetimi, kerkesa, shoferId) {

    // Kontrollimi i pronarit te udhetimit
    if (udhetimi.shofer_id !== shoferId) {
        return 403;
    }

    // Kontrollimi i pranimit te perseritur
    if (kerkesa.status === "e_pranuar") {
        return 200;
    }

    // Kontrollimi i vendeve
    if (udhetimi.vende <= 0) {
        return 409;
    }

    // Pranimi i kerkeses
    udhetimi.vende--;
    kerkesa.status = "e_pranuar";

    return 200;
}