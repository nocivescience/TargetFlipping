const lista = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const nuevaLista = lista.slice(2, 5); // Extrae elementos desde el índice 2 hasta el 4 (el 5 no se incluye)
console.log(nuevaLista); // Salida: [3, 4, 5]

const copiaLista = lista.slice(); // Crea una copia completa de la lista
console.log(copiaLista); // Salida: [1, 2, 3, 4, 5, 6, 7, 8, 9]

// Usando índices negativos
const ultimosTres = lista.slice(-3); // Extrae los últimos tres elementos
console.log(ultimosTres); // Salida: [7, 8, 9]

const entreIndicesNegativos = lista.slice(-5, -2); // Extrae desde el quinto elemento desde el final hasta el tercero desde el final
console.log(entreIndicesNegativos); // Salida: [5, 6, 7]



const lista2 = ['a', 'b', 'c', 'd', 'e'];
// quiero trabajar con splice
const nuevaLista2 = lista2.splice(1, 2, 'x', 'y'); // Elimina 2 elementos desde el índice 1 y agrega 'x' y 'y'
console.log(nuevaLista2); // Salida: ['b', 'c'] (elementos eliminados)
console.log(lista2); // Salida: ['a', 'x', 'y', 'd', 'e'] (lista modificada)

const lista3 = [10, 20, 30, 40, 50];
// quiero trabajar con splice
const eliminados = lista3.splice(2); // Elimina todos los elementos desde el índice 2 en adelante
console.log(eliminados); // Salida: [30, 40, 50] (elementos eliminados)
console.log(lista3); // Salida: [10, 20] (lista modificada)

const lista4 = ['p', 'q', 'r', 's', 't'];
// quiero trabajar con splice
const sinCambios = lista4.splice(0, 0, 'x', 'y'); // No elimina nada, solo agrega 'x