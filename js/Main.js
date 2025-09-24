alert("Bienvenido a la pelquería canina By Julieta")
let nombre = prompt("Ingresa tu nombre")
let nombreMascota = prompt("Ingresa el nombre de tu mascota")
let raza = prompt("¿Qué perrito es o qué tamaño tiene?")

const servicios = ["1.Baño y corte higiénico", "2.Baño y corte"]
function verServicios(listaServicios) {
    let mensaje = "¿Qué servicio necesitas?\nServicios disponibles:\n";

    for (let i = 0; i < listaServicios.length; i++) {
        mensaje += listaServicios[i] + "\n";

    }

    let opcion = prompt(mensaje);

    while (opcion !== "1" && opcion !== "2") {
        opcion = prompt("Opción inválida. Por favor, seleccione 1 o 2\n" + mensaje)
        if (opcion === "1") {
            verHorarios(horariosBaño);
        } else if (opcion === "2") {
            verHorarios(horariosCorte);
        }
    }
}

verServicios(servicios);


const horariosBaño = ["01/10: 10:00hs, 03/10 12:00h, 04/10 10:30hs"]
for (let i = 0; i < horariosBaño.length; i++) {
    prompt("¿Qué día y horario queres?\n" + horariosBaño)

    let horario = true

    while (horario == "01/10: 10:00hs" || horario == "03/10 12:00hs" || horario == "04/10 10:30hs") {
        if (horario == "01/10: 10:00hs") {
            prompt("Turno reserrvado para el 01/10 10hs")
        }
        else if (horario == "03/10: 12:00hs") {
            prompt("Turno reserrvado para el 03/10: 12:00hs")
        }

        else (horario == "04/10: 10:30hs"){
            prompt("Turno reserrvado para el 04/10: 10:30hs")
        }



    }

}

turnoBaño(horariosBaño);


const horariosCorte = ["01/10: 12:00hs - 17:30hs, 03/10 10:00h - 13:30hs - 18:00hs, 04/10 12:30hs - 16:30hs"]

for (let i = 0; i < horariosCorte.length; i++) {
    prompt("¿Qué día y horario queres?\n" + horariosCorte)

    turnoCorte(horariosCorte);

}


// let elegir = prompt("¿Qué servicio necesitas?(1/2)\n1. Baño y corte higiénico\n2. Baño y corte");

