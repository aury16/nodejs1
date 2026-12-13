// Creo un oggetto chiamato operazioni
const operazioni = {

    // Funzione per fare la somma
    somma: function(a, b) {
        return a + " + " + b + " = " + (a + b);
    },

    // Funzione per fare la sottrazione
    sottrazione: function(a, b) {
        return a + " - " + b + " = " + (a - b);
    },

    // Funzione per fare la moltiplicazione
    moltiplicazione: function(a, b) {
        return a + " * " + b + " = " + (a * b);
    },

    // Funzione per fare la divisione
    divisione: function(a, b) {
        return a + " / " + b + " = " + (a / b);
    }
};

// Stampo il nome dell'oggetto
console.log("oggetto operazioni");

// Stampo i risultati delle operazioni
console.log(operazioni.somma(100, 100));
console.log(operazioni.sottrazione(100, 7));
console.log(operazioni.moltiplicazione(5, 5));
console.log(operazioni.divisione(100, 5));
