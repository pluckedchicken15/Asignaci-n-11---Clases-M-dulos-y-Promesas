import * as modulo from "./saludo.mjs";

console.log(modulo.saludar("Andrea"));
console.log(modulo.sumar(10,10));

import Estudiante from "./Estudiante.js";

let estudiante1 = new Estudiante();
estudiante1.nombre="Andrea";
estudiante1.carrera="ISW";

console.log(estudiante1.saludar());
console.log(estudiante1.estudiar());
console.log(estudiante1.verPromedio());
