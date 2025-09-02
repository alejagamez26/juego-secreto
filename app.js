//FUNCIONES: Bloques de código que realizan una tarea y pueden retornar un valor.En otras palabras, cajas de instrucciones que puedo usar las veces que quiera dentro del programa. Por eso deben ser genéricas. 
//USOS: 
//Organizar el código: En lugar de tener todo desordenado, metes un conjunto de pasos dentro de una función con un nombre.
//Evitar repetir código (reutilización): Si haces lo mismo en varias partes, no necesitas copiar y pegar, solo llamas a la función.
//Permitir que tu código sea más flexible: Las funciones pueden recibir parámetros (datos de entrada) y devolver valores (resultado). Eso las hace adaptables a diferentes situaciones.

//POR EJEMPLO: Esta función aunque sirve, no es genérica, por ende no se puede reutilizar. 
//function asignarTextoElemento() {
    //let titulo = document.querySelector('h1');
    //titulo.innerHTML = "Juego del número secreto";
//}
//Hay que llamar la función sino no se ejecuta. 
//asignarTextoElemento()

let numeroSecreto = generarNumeroSecreto()
let intentos = 1;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

//FUNCIÓN GENÉRICA
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

asignarTextoElemento("h1", "Juego del número secreto");
asignarTextoElemento("p","Indica un número del 1 al 10");

function condicionesIniciales() {
    //Indicar mensaje de intervalo de números
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p",`Indica un número del 1 al ${numeroMaximo}`);
    //Generar número aleatorio 
    numeroSecreto = generarNumeroSecreto();
    //Inicializar el número de intentos
    intentos=1;
}

function verificarIntento() {
    //let numeroDeUsuario = document.querySelector(input); //Esto solo se hace si hay un solo Input
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); 
    
    console.log(numeroSecreto);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1)? "vez" : "veces" }` );
        document.getElementById("reiniciar").removeAttribute("disabled");

    } else {
        //El usuario no acertó
        if (numeroDeUsuario > numeroSecreto){
           asignarTextoElemento('p','El número secreto es menor'); 
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
    } 
    intentos++
    limpiarCaja ()
}

//Cuando vamos a crear una función siempre afuera (en el global)
function limpiarCaja () {
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; 
    //Si el número generado está incluido en la lista
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p", "Ya se sortearon todos los números posibles")
    } else { 

        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;

        }
    }
}

function reiniciarJuego() {
    //limpiar caja 
    limpiarCaja();
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");
}


//////////////////////////////////////////////////

//Document: para llamar un elemento de HTML a JavaScript 
// let titulo = document.querySelector('h1');

//Llamo la variable título y le asigno el texto
// titulo.innerHTML = "Juego del número secreto";

//let parrafo = document.querySelector('p');
//parrafo.innerHTML= "Indica un número del 1 al 10";
