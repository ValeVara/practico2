const readline = require("readline");

// Crear interfaz para leer datos de la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Pedir primer número
rl.question("Ingresa el primer número: ", function(num1) {
  rl.question("Ingresa el segundo número: ", function(num2) {

    // Convertir a números
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    // Operaciones
    console.log("Suma: " + (a + b));
    console.log("Resta: " + (a - b));
    console.log("Multiplicación: " + (a * b));
    console.log("División: " + (a / b));

    rl.close(); // cerrar interfaz
  });
});

rl.on("close", function() {
  console.log("\n¡Programa terminado!");
  process.exit(0);
});
