
// TASK 1: Crear objeto de productos

const productos = {
  1: { id: 1, nombre: "Pan", precio: 2000 },
  2: { id: 2, nombre: "Leche", precio: 3500 },
  3: { id: 3, nombre: "Queso", precio: 5000 }
};

console.log(" Productos (Objeto):");
console.log(productos);


// TASK 2: Uso de Set

const numeros = new Set([1, 2, 2, 3, 4, 4]);

console.log("\n Set sin duplicados:");
console.log(numeros);

// Agregar un número
numeros.add(5);


console.log("\n¿Existe el número 3?");
console.log(numeros.has(3)); // true

// Eliminar un número
numeros.delete(2);

console.log("\n Set después de agregar 5 y eliminar 2:");
console.log(numeros);

// Recorrer Set con for...of
console.log("\n Recorrido del Set:");
for (const num of numeros) {
  console.log(num);
}


// TASK 3: Crear Map

const categorias = new Map();

categorias.set("Comida", "Pan");
categorias.set("Bebida", "Leche");
categorias.set("Lácteo", "Queso");

console.log("\n Map de categorías:");
console.log(categorias);


// TASK 4: Iterar estructuras

// Recorrer objeto con for...in
console.log("\n Recorrido del objeto productos:");
for (const clave in productos) {
  console.log(productos[clave]);
}

// Recorrer Map con forEach
console.log("\n Recorrido del Map:");
categorias.forEach((valor, clave) => {
  console.log(`${clave}: ${valor}`);
});

// TASK 5: Validaciones

function validarProducto(producto) {
  if (!producto.id || !producto.nombre || !producto.precio) {
    return false;
  }
  return true;
}

console.log("\n Validación de productos:");
for (const clave in productos) {
  const producto = productos[clave];

  if (validarProducto(producto)) {
    console.log(` Producto válido: ${producto.nombre}`);
  } else {
    console.log(" Producto inválido");
  }
}


// EXTRA: Métodos Object.keys, values, entries

console.log("\n Object.keys:");
console.log(Object.keys(productos));

console.log("\n Object.values:");
console.log(Object.values(productos));

console.log("\n Object.entries:");
console.log(Object.entries(productos));