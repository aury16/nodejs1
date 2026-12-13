// const serve per creare una variabile che non cambia
// function serve per definire una funzione

const somma = function(a, b) {
    return a + b;
};

const moltiplicazione = function(a, b) {
    return a * b;
};

const divisione = function(a, b) {
    return a / b;
};

const sottrazione = function(a, b) {
    return a - b;
};

// Creo un array che contiene le quattro funzioni
let operazioni = [somma, moltiplicazione, divisione, sottrazione];

// let crea una variabile che può cambiare
// for ripete le istruzioni per ogni funzione
// i = 0 indica da dove inizia il ciclo
// i < 4 indica quante volte viene ripetuto
// i++ aumenta i di 1 ad ogni giro

for (let i = 0; i < 4; i++) {

    // console.log stampa il risultato sullo schermo
    // operazioni[i] richiama la funzione nell'array
    console.log(operazioni[i](10, 2));
}
