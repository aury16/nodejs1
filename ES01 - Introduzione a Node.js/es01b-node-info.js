 //Stampa semplicemente il testo tra virgolette nella console.
console.log('Ciao mondo');  
 //Mostra la versione di Node.js attualmente installata ed in esecuzione sul server
console.log('Versione Node.js:', process.version);
console.log('Sistema operativo:', process.platform); //Indica la piattaforma del sistema operativo su cui sta girando Node.js
console.log('Architettura CPU:', process.arch); //Mostra l'architettura del processore (CPU) del server
console.log('Directory corrente:', process.cwd()); //Sta per Current Working Directory. È una funzione 
//che restituisce il percorso completo della cartella in cui ti trovi attualmente 
//all'interno del terminale quando esegui lo script.
console.log('Tempo di esecuzione (secondi):', process.uptime()); //È una funzione che restituisce il tempo 
//(in secondi) trascorso da quando lo script Node.js è stato avviato fino al momento in cui viene eseguito quel comando.

