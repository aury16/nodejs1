
// Creo una funzione che stampa un messaggio
const hoFinito = function() {
    console.log("lavoro completato!");
};

// Creo una seconda funzione che stampa un messaggio
const nonRiesco = function() {
    console.log("Non sono capace!");
};

// Creo una funzione che riceve un'altra funzione come parametro
const pippo = function(callback) {

    // Stampo i numeri da 1 a 10
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }

    // Eseguo la funzione ricevuta come parametro
    callback();
};

// Chiamo pippo passando la prima funzione
pippo(hoFinito);

// Chiamo pippo passando la seconda funzione
pippo(nonRiesco);
