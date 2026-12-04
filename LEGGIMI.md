
# Sirio Costruzioni · nuovo sito

Sito statico multipagina in HTML, CSS e JavaScript. Le pagine, le immagini e gli script sono utilizzabili senza dipendenze di rete. Le azioni telefoniche, l’email e i collegamenti a servizi esterni richiedono le rispettive app o connessioni.

## Proposte alternative della home

Aprire **Proposte.html** per confrontare sei home ai percorsi `/1/index.html`–`/6/index.html`. Dettagli, riferimenti agli ZIP e verifiche in **PROPOSTE.md**. Il comando `node build.mjs` rigenera anche queste pagine.

## Anteprima locale

Dopo aver estratto tutto lo ZIP, aprire **Apri-Sito.html** con un doppio clic. La copia in **anteprima** usa gli stessi stili, foto e interazioni, con collegamenti adatti all’apertura da disco.

Per provare la versione destinata al dominio, dalla cartella estratta eseguire:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Aprire [http://127.0.0.1:8765/](http://127.0.0.1:8765/). La cartella **dist** contiene il sito completo e pronto per un hosting statico. Il server Python supporta le directory delle pagine, ma le regole _redirects e _headers sono interpretate dall’hosting.

## Anteprima su GitHub Pages

Genera la copia usando l’URL pubblico del progetto e una nuova cartella di destinazione. Per questo repository:

```sh
node export-github-pages.mjs https://brack04nc.github.io/siriocostruzioni/ docs
```

L’export riparte dai sorgenti, include `.nojekyll` e adatta collegamenti, immagini e metadati alla sottocartella del sito. Conserva `noindex` e omette la sitemap. La build ordinaria in `dist` è separata.

In **Settings → Pages**, seleziona **Deploy from a branch**, il ramo che contiene la build e `/docs`. L’indirizzo principale mostra le sei proposte con i loro nomi. Il collegamento **Confronta le anteprime** apre `/proposte/` con le miniature e le descrizioni.

## Modifiche

- **content.mjs** contiene riferimenti aziendali, schede dei lavori, servizi, descrizioni e sorgenti delle immagini.
- **layout.mjs** contiene la struttura comune e la generazione dei metadati.
- **legal.mjs** genera le pagine Privacy, Cookie e Dati societari. L’export per GitHub Pages aggiunge le informazioni specifiche di quel servizio.
- **build.mjs** genera le pagine HTML, il sitemap e le regole di migrazione.
- **dist/assets** contiene CSS, JavaScript, logo e immagini WebP.
- **image-manifest.json** indica le varianti disponibili e le dimensioni delle immagini.

Dopo aver cambiato testi, metadati o struttura, rigenerare con **node build.mjs**. Il comando usa il dominio aziendale per canonical, dati strutturati e sitemap. Per un’anteprima separata usare **node build.mjs --preview=https://esempio.test**: i metadati useranno quell’indirizzo. Le pagine saranno raggiungibili dai crawler, che potranno leggere la direttiva `noindex`. L’anteprima non contiene la sitemap. Per limitare l’accesso a un’anteprima riservata, attiva l’autenticazione sull’hosting. I file compilati sono inclusi nello ZIP, quindi per visionare o pubblicare l’export non serve Node.

Titoli e descrizioni dei servizi sono in **content.mjs**. Le pagine collegano i servizi ai lavori pertinenti, mentre la sitemap comprende le immagini dei progetti. I dati strutturati collegano l’impresa, il sito e la pagina corrente. CSS e JavaScript hanno un identificatore calcolato dal contenuto per aggiornare la cache quando cambiano.

## Passaggio al dominio aziendale

- Conservare i percorsi dei due servizi, degli immobili e dei contatti. L’hosting deve risolvere gli indirizzi sia con sia senza barra finale, reindirizzando alla versione canonica con barra.
- **/gallery** e **/catalogo** reindirizzano a **/lavori/**. Le regole per hosting compatibili sono in **dist/_redirects**. Su hosting diversi impostare gli equivalenti 301. Ci sono anche pagine di reindirizzamento HTML per anteprime statiche.
- Le foto e il marchio provengono dal sito aziendale e dalle sue gallerie. Prima della pubblicazione sul dominio aziendale confermare i diritti di riutilizzo, i crediti dei progettisti, i nomi e le descrizioni degli interventi. Le foto delle tavole di Castelfidardo sono presentate come materiale di progetto. La sezione permette di chiedere disponibilità senza indicare unità attive.
- Completare i **Dati societari** con la visura aggiornata e il capitale effettivamente versato. Far verificare le informative con il titolare del trattamento, usando i fornitori, i log, la conservazione e le garanzie di trasferimento della configurazione definitiva.
- La mappa dei Contatti è un collegamento esterno a Google Maps. Il codice statico non carica mappe, analitiche o pulsanti social incorporati e non imposta cookie. Verificare le richieste effettive e gli eventuali cookie introdotti dall’hosting sul dominio definitivo.
- Il modulo apre una bozza con il client di posta del visitatore e non effettua invii automatici. Sono disponibili anche telefono e indirizzo email diretti. Per ricevere dal browser senza client di posta, il modulo va collegato a un servizio di invio concordato con l’impresa.
- Controllare le proprietà dei domini, incluso impresaedileancona.com, verificare i redirect effettivi e inviare il nuovo sitemap in Search Console dopo il passaggio.
