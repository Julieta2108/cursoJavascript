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

    let continuar = true
    while (continuar) {
        let horariosBaño = parseInt(prompt("1. 01/10 10:00hs, 2. 03/10 12:00hs, 3. 04/10 10:30hs"))

        switch (horariosBaño) {
            case 1:
                alert("Turno reservado para el 01/10 10:00hs")
                break
            case 2:
                alert("Turno reservado para el 03/10 12:00hs")
                break
            case 3:
                alert("Turno reservado para el 04/10 10:30hs")
                break
            default:
                alert("Opción incorrecta" + horariosBaño)
        }

        let elegir = prompt("¿Desea sacar otro turno?(si/no)")
        if (elegir == "no") {
            continuar = false
            alert("Gracias, los esperamos!")
        }

    }




    let seguir = true
    while (continuar) {
        let horariosCorte = parseInt(prompt("1. 01/10 15:00hs, 2. 03/10 16:00hs, 3. 04/10 14:30hs"))

        switch (horariosCorte) {
            case 1:
                alert("Turno reservado para el 01/10 15:00hs")
                break
            case 2:
                alert("Turno reservado para el 03/10 16:00hs")
                break
            case 3:
                alert("Turno reservado para el 04/10 14:30hs")
                break
            default:
                alert("Opción incorrecta" + horariosCorte)
        }
        let elegir = prompt("¿Desea sacar otro turno?(si/no)")
        if (elegir == "no") {
            seguir = false
            alert("Gracias, los esperamos!")
        }
    }
    // Se pueden poner mas opciones de turnos de un mismo dia por ejemplo? hay alguna forma de hacerlo mas sencillo y no tanto codigo?


}


verServicios(servicios);












// Pruebas que hice hasta que lograr objetivos:



//     function reservarHorarioBaño(listaHorariosBaño) {

//         let horariosBaño = parseInt(prompt("1. 01/10 10:00hs, 2. 03/10 12:00hs, 3. 04/10 10:30hs"))
//     }

//     switch (horariosBaño) {
//         case 1:
//             alert("Turno reservado para el 01/10 10:00hs")
//             break
//         case 2:
//             alert("Turno reservado para el 03/10 12:00hs")
//             break
//         case 3:
//             alert("Turno reservado para el 04/10 10:30hs")
//             break
//         default:
//             alert("Opción incorrecta" + horariosBaño)
//     }

// reservarHorarioBaño(listaHorariosBaño);



// while (horariosBaño == "01/10: 10:00hs" || horariosBaño == "03/10 12:00hs" || horariosBaño == "04/10 10:30hs") {
//     if (horariosBaño == "01/10: 10:00hs") {
//         alert("Turno reserrvado para el 01/10 10hs")
//     }
//     else if (horariosBaño == "03/10: 12:00hs") {
//         alert("Turno reserrvado para el 03/10: 12:00hs")
//     }

//     else if (horariosBaño == "04/10: 10:30hs") {
//         alert("Turno reserrvado para el 04/10: 10:30hs")
//     }




// }

// const horariosBaño = ["01/10: 10:00hs, 03/10 12:00h, 04/10 10:30hs"]
// function turnoBaño(horariosBaño) {
//     let turno = "Seleccione el día/horario que desea\n";
// }
// for (let i = 0; i < horariosBaño.length; i++)
//     prompt(turno + horariosBaño)




// const horariosCorte = ["01/10: 12:00hs - 17:30hs, 03/10 10:00h - 13:30hs - 18:00hs, 04/10 12:30hs - 16:30hs"]

// for (let i = 0; i < horariosCorte.len/th; i++) {
//     prompt("¿Qué día y horario queres?\n" + horariosCorte)

//     turnoCorte(horariosCorte);

// }


// let elegir = prompt("¿Qué servicio necesitas?(1/2)\n1. Baño y corte higiénico\n2. Baño y corte");

