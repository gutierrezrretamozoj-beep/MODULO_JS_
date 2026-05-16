// mensaje de inicio en consola
console.log("Inicializando el programa.....");

// pide el nombre
const username = prompt("ingrese su nombre");

// pide edad
let userage = prompt("ingrese su edad");
userage = Number(userage)

// valida la edad
if (isNaN(userage) || userage === 0){
    console.error("Error, por favor ingrese una edad valida en numeros.");
    alert("Error, por favor ingrese una edad valida en numeros.");
} else{
    // mensaje en caso de ser menor de edad
    if (userage < 18){
        alert(`hola ${username}, Eres menor de edad . ¡Sigue aprendiendo y disfrutando del programa!` );
        console.log(`hola ${username}, Eres menor de edad . ¡Sigue aprendiendo y disfrutando del programa! `);
    }
    // mensaje en caso de ser mayor de edad
    else{
        alert(`Hola ${username}, Eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación! `);
         console.log(`hola ${username},Eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación! `)
    }
 }

