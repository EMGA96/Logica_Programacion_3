
// Importar el módulo readline
const readline = require('readline');

// Crear interfaz para leer desde stdin y escribir en stdout
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Pedir datos al usuario
rl.question('\nBienvenido al programa de factorizacion.\n\nPor favor introduce 1 numero entero y te dire el factorial: ', (cel) => {

    let resultado = 1;

    if(cel === ""){
        console.log("Ingresa un numero pues");
    }
    if ((/^[0-9]+$/.test(cel))) {
        for(i=cel; i>0; i--){
            resultado = resultado * i;
        }
        console.log(`Factorial = ${resultado}!`);
    }else{
        console.log("Solo se aceptan números enteros");
    }
   
   rl.close(); // Cerrar la interfaz
});




