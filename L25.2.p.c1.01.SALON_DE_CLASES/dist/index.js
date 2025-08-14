import Cl_salon from "./Cl_salon.js";
import Cl_estudiante from "./Cl_estudiante.js";
let salon = new Cl_salon();
salon.procesarEstudiante(new Cl_estudiante("Luis", 16, "M"));
salon.procesarEstudiante(new Cl_estudiante("José", 20, "M"));
salon.procesarEstudiante(new Cl_estudiante("Carmen", 18, "F"));
salon.procesarEstudiante(new Cl_estudiante("Ana", 19, "F"));
console.log("La edad promedio: " + salon.edadProm);
console.log("El estudiante de mayor edad: " + salon.mayE);
console.log("Porcentaje de chicas de mayor edad: " + salon.porc_MG);
let salida = document.getElementById("salida");
if (salida)
    salida.innerHTML =
        "La edad promedio: " +
            salon.edadProm +
            "<br>" +
            "El estudiante de mayor edad: " +
            salon.mayE +
            "<br>" +
            "Porcentaje de chicas de mayor edad: " +
            salon.porc_MG;
else
    console.log("No se encontró la etiqueta");
