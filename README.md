# Quizzone
Quiz da soli o in coppia, dal telefono, con regia del conduttore. Il gioco è `index.html`.

In `sorgenti/` ci sono i file di lavoro: `npm install`, poi `node build.js` crea `dist/index.html` da copiare qui sopra. `test.js` simula una partita completa, `demo.js` crea la demo.
Le domande sono all'inizio dello script in `sorgenti/src.html`.

La stessa pagina contiene due giochi, a scelta dall'ingresso: Quizzone e Cento noi, tutti e due da soli o in coppia. `test-centonoi.js` prova il secondo.

Cento noi ha quattro manche da 30 domande (`MANCHE` in `src.html`): in ognuna 10 simpatiche, 10 imbarazzanti e 10 piccanti, mescolate. A fine manche esce la classifica e si passa alla successiva con gli stessi iscritti, fino a 30 (`MAX`). `test-manche.js` prova le quattro manche con 30 giocatori.

Ogni conduttore che entra da un telefono diverso apre una partita separata, con il suo QR. `test-tavoli.js` prova due tavoli insieme.

`delitto.html` è la cena con delitto (Delitto a Villa Alberico): pagina a sé, con un solo codice per tutto il tavolo e la scelta del personaggio dal telefono, collegata dall'ingresso di `index.html`. I sorgenti sono `delitto-src.html` e `delitto-ritratti.js` (caricature); `node build.js` crea `dist/delitto.html`, `test-delitto.js` simula una serata intera.

`torre.html` è la escape room (La torre di mezzanotte), stessa rete della cena con delitto. I sorgenti sono `torre-src.html` e `torre-ritratti.js`; `node build.js` crea `dist/torre.html`, `test-torre.js` controlla gli enigmi e simula una partita.

In Cento noi il conduttore può giocare anche lui dalla regia ("Gioco anch'io"); `test-regia.js` lo prova.

Delitto e torre si giocano anche da soli contro il PC (`delitto.html#solo`, `torre.html#solo`), senza rete: `test-solo.js` prova una partita intera di ciascuno.
