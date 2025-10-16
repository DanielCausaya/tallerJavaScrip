// punto 1
// 1. ¿Qué significa que JavaScript sea interpretado y tipado dinámico?
//respuestas
//Interpretado: se ejecuta línea por línea sin compilar
// Tipado dinámico: las variables pueden cambiar de tipo

//ejemplo
let dato = 10; //tipo de numero
dato = "texto";      // ahora es string
console.log("Tipo dinámico:", typeof dato); // "string"
 
//2. Diferencias entre var, let y const

//respuestas
// var: alcance de función, puede redeclararse
var nombre = "Ana";
var nombre = "Luis"; // redeclaración permitida

// let: alcance de bloque, no se puede redeclarar
let edad = 25;
// let edad = 30; // Error: no se puede redeclarar
edad = 30; // se puede reasignar
// const: alcance de bloque, no se puede redeclarar ni reasignar
const PI = 3.1416;
// PI = 3.14; // Error: no se puede cambiar
console.log(nombre, edad, PI);

// 3. Operadores aritméticos y de comparación
//respuestas
// 
let a = 5, b = 3;

console.log("Suma:", a + b);          // 8
console.log("Resta:", a - b);         // 2
console.log("Multiplicación:", a * b); // 15
console.log("División:", a / b);      // 1.666...
console.log("Potencia:", a ** b);     // 125
console.log("Módulo:", a % b);        // 2

console.log("== :", a == "5");        // true (compara valor)
console.log("=== :", a === "5");      // false (compara valor y tipo)

// 4. Tipos de datos primitivos y objetos
// Primitivos
let texto = "Hola";        // string
let numero = 42;           // number
let booleano = true;       // boolean
let indefinido;            // undefined
let nulo = null;           // null

// Objeto literal
let persona = { nombre: "Daniel", edad: 20 };

console.log(typeof texto);       // string
console.log(typeof numero);      // number
console.log(typeof booleano);    // boolean
console.log(typeof indefinido);  // undefined
console.log(typeof nulo);        // object (caso especial)
console.log(typeof persona);     // object

// 5. Funciones: declaración, parámetros, retorno y scope
function saludar(nombre) {
  return "Hola " + nombre;
}

let mensaje = saludar("Daniel");
console.log(mensaje); // Hola Daniel

// Scope: variable dentro de función
function ejemploScope() {
  let local = "solo aquí";
  console.log(local);
}
ejemploScope();
// console.log(local); // Error: fuera del scope

// 6. Arrays y métodos básicos
let frutas = ["manzana", "banana"];

frutas.push("naranja");   // agrega al final
frutas.pop();             // elimina el último
console.log("Frutas:", frutas);       // ["manzana", "banana"]
console.log("Cantidad:", frutas.length); // 2

// 7. Objetos literales y la palabra clave this
let estudiante = {
  nombre: "Daniel",
  saludar: function() {
    console.log("Hola, soy " + this.nombre);
  }
};

estudiante.saludar(); // Hola, soy Daniel



