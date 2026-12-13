
const EventEmitter = require('events');

// Creiamo la classe Blog
class Blog extends EventEmitter {

    constructor() {
        super();

        // Creiamo un array vuoto per gli articoli
        this.articoli = [];
    }

    // Metodo per pubblicare un articolo
    pubblicaArticolo(titolo, autore) {

        // Creiamo l'articolo con i suoi dati
        const articolo = {
            id: this.articoli.length + 1,
            titolo: titolo,
            autore: autore,
            data: new Date()
        };

        // Aggiungiamo l'articolo all'array
        this.articoli.push(articolo);

        // Comunichiamo che è stato pubblicato un articolo
        this.emit('nuovo-articolo', articolo);
    }
}

// Creiamo il blog
const blog = new Blog();

// Creiamo un contatore
let contatore = 0;


// PRIMO LISTENER: simula l'invio delle email
blog.on('nuovo-articolo', (articolo) => {

    console.log("Email inviata!");
    console.log("Nuovo articolo: " + articolo.titolo);

});


// SECONDO LISTENER: aggiorna il numero degli articoli
blog.on('nuovo-articolo', (articolo) => {

    contatore = contatore + 1;

    console.log("Numero articoli: " + contatore);

});


// TERZO LISTENER: registra l'articolo nel log
blog.on('nuovo-articolo', (articolo) => {

    console.log("LOG: Pubblicato da " + articolo.autore);

});


// Pubblichiamo tre articoli
blog.pubblicaArticolo("JavaScript", "Mario");
blog.pubblicaArticolo("Node.js", "Luca");
blog.pubblicaArticolo("Eventi", "Anna");
