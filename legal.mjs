import {business} from "./content.mjs";
import {escape, pageIntro, route} from "./layout.mjs";

const githubPages = process.argv.includes("--github-pages");
const email = `<a href="mailto:${business.email}">${business.email}</a>`;
const external = (href, label) => `<a href="${href}" rel="noreferrer">${label}</a>`;
const githubPrivacy = external("https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement", "Informativa privacy di GitHub");
const googlePrivacy = external("https://policies.google.com/privacy?hl=it", "Informativa privacy di Google");

function legalPage(title, lead, sections) {
  return pageIntro("Informazioni sul sito", title, lead) + `
    <section class="section-small legal-document"><div class="shell">
      <nav class="legal-toc" aria-label="In questa pagina"><ul>
        ${sections.map(({id, heading}) => `<li><a href="#${id}">${heading}</a></li>`).join("\n")}
      </ul></nav>
      <div class="prose">
        ${sections.map(({id, heading, body}) => `<section aria-labelledby="${id}"><h2 id="${id}">${heading}</h2>${body}</section>`).join("\n")}
      </div>
    </div></section>`;
}

const hosting = githubPages
  ? `<p>Questa anteprima è ospitata su GitHub Pages. GitHub registra e conserva per finalità di sicurezza l’indirizzo IP di chi visita le pagine, anche quando il visitatore non ha effettuato l’accesso a GitHub. GitHub descrive come gestisce i dati, anche negli Stati Uniti, e le relative garanzie nella propria informativa.</p><p>${external("https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages", "Come funziona GitHub Pages")} · ${githubPrivacy}</p>`
  : `<p>Quando consulti il sito online, il servizio di hosting riceve dati tecnici necessari a consegnare e proteggere le pagine, come l’indirizzo IP, l’orario della richiesta e la pagina richiesta. L’eventuale registrazione di questi dati dipende dalla configurazione del servizio. Se apri una copia da disco, la lettura delle pagine non richiede una connessione all’hosting.</p>`;

export const privacyBody = () => legalPage(
  "Informativa privacy",
  "Come Sirio Costruzioni tratta i dati quando visiti il sito, chiedi informazioni o prepari una richiesta di sopralluogo.",
  [
    {id:"titolare", heading:"Chi tratta i dati", body:`<div class="legal-disclosure"><p><strong>${escape(business.name)}</strong> è il titolare del trattamento per le richieste che riceve. Puoi contattare l’impresa all’indirizzo ${escape(business.address)} o via email a ${email}.</p></div><p>L’informativa riguarda il trattamento dei dati raccolti attraverso il sito e i recapiti qui indicati, ai sensi dell’articolo 13 del Regolamento (UE) 2016/679.</p>`},
    {id:"richieste", heading:"Richieste di informazioni, sopralluoghi e preventivi", body:`<p>Se ci scrivi o ci chiami, usiamo il tuo nome, il recapito, le informazioni sull’intervento e ciò che scegli di comunicarci, compresi eventuali allegati che invii via email.</p><p>Il modulo prepara una bozza nel browser. Sei tu a inviare il messaggio dalla tua app di posta. Prima dell’invio Sirio Costruzioni non riceve i campi compilati. Il tipo di intervento è facoltativo ove indicato. Se mancano un recapito o le informazioni essenziali, potremmo non riuscire a rispondere o a valutare il progetto.</p><p>Per le richieste relative a un sopralluogo, a un preventivo o a un intervento la base giuridica è l’esecuzione di misure precontrattuali che chiedi tu (art. 6, par. 1, lett. b, GDPR). Per i contatti generali e la gestione dei recapiti professionali la base giuridica è il legittimo interesse a rispondere e a gestire la corrispondenza (lett. f).</p>`},
    {id:"navigazione", heading:"Dati di navigazione e sicurezza", body:`${hosting}<p>Per i dati tecnici trattati da Sirio Costruzioni per il funzionamento e la sicurezza del sito, la base giuridica è il legittimo interesse a erogare e proteggere il servizio (art. 6, par. 1, lett. f, GDPR). Per i dettagli sulla navigazione vedi le <a href="${route("cookie")}">informazioni sui cookie</a>.</p>`},
    {id:"destinatari", heading:"Chi può ricevere i dati", body:`<p>Possono accedere alle informazioni le persone autorizzate da Sirio Costruzioni a gestire il sito e le richieste, nonché i fornitori di hosting, assistenza tecnica e posta per il servizio che svolgono. Il recapito email pubblicato è una casella Gmail. Per maggiori informazioni sui trattamenti del fornitore consulta l’${googlePrivacy}.</p><p>Se un fornitore tratta dati fuori dallo Spazio economico europeo, si applicano le condizioni del capo V del GDPR. Puoi contattare l’impresa per informazioni sui trattamenti e sulle garanzie applicabili al caso che ti riguarda.</p>`},
    {id:"conservazione", heading:"Quanto conserviamo i dati", body:`<p>Per la corrispondenza, il criterio è il tempo necessario a esaminare la richiesta, rispondere e dare seguito agli accordi o agli impegni collegati. Se ne deriva un rapporto contrattuale, o se occorre adempiere a un obbligo di legge o tutelare un diritto, i dati pertinenti possono essere conservati per i tempi previsti per quella finalità. Per i dati tecnici si considera il periodo necessario a erogare il servizio e gestire eventuali problemi di sicurezza.</p>`},
    {id:"diritti", heading:"I tuoi diritti", body:`<p>Puoi chiedere accesso, rettifica, cancellazione e limitazione del trattamento. Nei casi previsti puoi chiedere la portabilità o opporti al trattamento basato sul legittimo interesse. Il sito non adotta decisioni automatizzate né effettua profilazione.</p><p>Per esercitare i diritti scrivi a ${email}. Puoi inoltre presentare un ${external("https://www.garanteprivacy.it/diritti/come-agire-per-tutelare-i-tuoi-dati-personali/reclamo", "reclamo al Garante per la protezione dei dati personali")} o a un’altra autorità di controllo competente.</p>`}
  ]
);

export const cookieBody = () => legalPage(
  "Informazioni sui cookie",
  "Quali componenti usa il sito e cosa succede quando apri un servizio esterno.",
  [
    {id:"componenti", heading:"Componenti del sito", body:`<div class="legal-disclosure"><p>Il codice di questo sito non imposta cookie e non salva informazioni in memoria persistente del browser. Le pagine non caricano analisi del traffico, strumenti pubblicitari, mappe incorporate o pulsanti social di terze parti.</p></div><p>Il menu, le gallerie e la preparazione della bozza email funzionano nella pagina. Per questi componenti non è richiesto un consenso ai cookie.</p>`},
    {id:"hosting", heading:"Hosting e accessi", body:`${githubPages ? `<p>L’anteprima è ospitata su GitHub Pages, che registra gli indirizzi IP a fini di sicurezza. Per i dettagli consulta l’${githubPrivacy}.</p>` : `<p>Il servizio di hosting può ricevere dati tecnici necessari per consegnare le pagine. Un registro di accesso del server è distinto da un cookie nel browser.</p>`}<p>Per sapere come sono trattati i dati di navigazione, consulta l’<a href="${route("privacy")}#navigazione">informativa privacy</a>.</p>`},
    {id:"servizi-esterni", heading:"Collegamenti esterni", body:`<p>Le indicazioni su Google Maps e la pagina Facebook sono collegamenti esterni. Il sito non carica questi servizi durante la navigazione. Aprendo uno di questi collegamenti entri nel servizio del relativo fornitore, che può trattare dati tecnici e usare cookie in base alle proprie impostazioni.</p><ul><li>${googlePrivacy}</li><li>${external("https://www.facebook.com/privacy/policy/", "Informativa privacy di Meta")}</li></ul>`}
  ]
);

export const companyBody = () => legalPage(
  "Dati societari",
  "Identità e recapiti di Sirio Costruzioni S.r.l.",
  [
    {id:"impresa", heading:"L’impresa", body:`<dl class="legal-identity">
      <div><dt>Denominazione</dt><dd>${escape(business.name)}</dd></div>
      <div><dt>Partita IVA</dt><dd>${escape(business.vat)}</dd></div>
      <div><dt>Indirizzo</dt><dd>${escape(business.address)}</dd></div>
      <div><dt>Email</dt><dd>${email}</dd></div>
      <div><dt>Telefono</dt><dd><a href="tel:${business.telephone}">${escape(business.phoneLabel)}</a></dd></div>
    </dl>`},
    {id:"sito", heading:"Informazioni sul sito", body:`<ul><li><a href="${route("privacy")}">Informativa privacy</a></li><li><a href="${route("cookie")}">Informazioni sui cookie</a></li></ul>`}
  ]
);
