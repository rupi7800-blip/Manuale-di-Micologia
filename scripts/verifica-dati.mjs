// Validazione dei dati a build-time: struttura, vocabolari, riferimenti incrociati e formato dei DOI/PMID.
// Esce con codice 1 se trova errori, così `npm run build` si ferma.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const radice = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data');
const leggi = (p) => JSON.parse(readFileSync(join(radice, p), 'utf8'));

const vocab = leggi('vocabolari.json');
const fonti = leggi('fonti.json');
const glossario = leggi('glossario.json');
const specie = readdirSync(join(radice, 'species'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ file: f, dati: leggi(join('species', f)) }));

const errori = [];
const err = (dove, msg) => errori.push(`${dove}: ${msg}`);
const stringa = (v) => typeof v === 'string' && v.trim().length > 0;

// --- Fonti
const idFonti = new Set();
for (const f of fonti) {
  const d = `fonti.json[${f.id}]`;
  if (!stringa(f.id)) err(d, 'id mancante');
  if (idFonti.has(f.id)) err(d, 'id duplicato');
  idFonti.add(f.id);
  if (!['antica', 'moderna'].includes(f.tipo)) err(d, `tipo non valido: ${f.tipo}`);
  if (!stringa(f.citazione)) err(d, 'citazione mancante');
  if (!stringa(f.anno)) err(d, 'anno mancante');
  if (!['pubmed', 'da-verificare'].includes(f.verifica)) err(d, `verifica non valida: ${f.verifica}`);
  if (f.doi && !/^10\.\d{4,9}\/\S+$/.test(f.doi)) err(d, `DOI malformato: ${f.doi}`);
  if (f.pmid && !/^\d{1,9}$/.test(f.pmid)) err(d, `PMID malformato: ${f.pmid}`);
  if (f.verifica === 'pubmed' && !f.pmid) err(d, 'una fonte "pubmed" richiede il PMID');
  if (f.tipo === 'moderna' && f.verifica === 'da-verificare' && !stringa(f.nota)) err(d, 'una fonte da verificare richiede una nota');
}

// --- Glossario
const slugTermini = new Set(Object.keys(vocab.aree));
for (const t of glossario) {
  const d = `glossario.json[${t.slug}]`;
  if (!stringa(t.slug) || !stringa(t.termine) || !stringa(t.definizione)) err(d, 'campi obbligatori mancanti');
  if (!Object.keys(vocab.categorieGlossario).includes(t.categoria)) err(d, `categoria non valida: ${t.categoria}`);
  if (slugTermini.has(t.slug)) err(d, 'slug duplicato (anche con le aree)');
  slugTermini.add(t.slug);
}

// --- Specie
const slugSpecie = new Set();
for (const { file, dati: s } of specie) {
  const d = `species/${file}`;
  for (const k of ['slug', 'nomeScientifico', 'famiglia', 'sintesi']) if (!stringa(s[k])) err(d, `campo mancante: ${k}`);
  if (slugSpecie.has(s.slug)) err(d, 'slug duplicato');
  slugSpecie.add(s.slug);
  if (file !== `${s.slug}.json`) err(d, `il nome file deve essere ${s.slug}.json`);

  for (const k of ['it', 'en', 'zh', 'ja']) if (!Array.isArray(s.nomiComuni?.[k])) err(d, `nomiComuni.${k} mancante`);
  for (const f of s.forme ?? []) if (!(f in vocab.forme)) err(d, `forma sconosciuta: ${f}`);
  for (const k of ['habitat', 'substrato', 'distribuzione']) if (!stringa(s.ecologia?.[k])) err(d, `ecologia.${k} mancante`);
  if (!s.partiUsate?.length) err(d, 'partiUsate vuoto');

  const controllaFonti = (dove, ids, obbligatorie) => {
    if (obbligatorie && !ids?.length) err(d, `${dove}: nessuna fonte collegata`);
    for (const id of ids ?? []) if (!idFonti.has(id)) err(d, `${dove}: fonte inesistente "${id}"`);
  };
  const controllaAree = (dove, aree) => {
    if (!aree?.length) err(d, `${dove}: nessuna area`);
    for (const a of aree ?? []) if (!(a in vocab.aree)) err(d, `${dove}: area sconosciuta "${a}"`);
  };

  // Una specie senza uso tradizionale documentato è ammessa solo se la lacuna è dichiarata («Uso tradizionale: …»).
  if (!s.tradizioni?.length && !(s.lacune ?? []).some((l) => l.trim().startsWith('Uso tradizionale:') && l.trim().length > 30))
    err(d, 'nessuna tradizione e nessuna lacuna «Uso tradizionale:»');
  for (const t of s.tradizioni ?? []) {
    if (!(t.tradizione in vocab.tradizioni)) err(d, `tradizione sconosciuta: ${t.tradizione}`);
    if (!t.usi?.length && !stringa(t.sintesi)) err(d, `tradizione ${t.tradizione}: nessun uso e nessuna sintesi`);
    for (const u of t.usi ?? []) {
      if (!stringa(u.uso)) err(d, 'uso senza testo');
      controllaAree(`uso "${u.uso?.slice(0, 40)}"`, u.aree);
      controllaFonti(`uso "${u.uso?.slice(0, 40)}"`, u.fonti, true);
    }
  }

  for (const c of s.ricerca?.composti ?? []) {
    if (!slugTermini.has(c.slug)) err(d, `composto senza voce di glossario: ${c.slug}`);
    controllaFonti(`composto ${c.slug}`, c.fonti ?? [], false);
  }
  for (const m of s.ricerca?.meccanismi ?? []) controllaFonti('meccanismo', m.fonti, true);
  for (const m of s.ricerca?.studi ?? []) {
    if (!['in-vitro', 'animale', 'umano', 'revisione'].includes(m.tipo)) err(d, `tipo di studio non valido: ${m.tipo}`);
    controllaFonti(`studio ${m.tipo}`, m.fonti, true);
  }
  for (const e of s.ricerca?.evidenzePerArea ?? []) {
    if (!(e.livello in vocab.evidenza)) err(d, `livello di evidenza sconosciuto: ${e.livello}`);
    controllaAree(`evidenza ${e.area}`, [e.area]);
    controllaFonti(`evidenza ${e.area}`, e.fonti, true);
  }
  // Sicurezza: le fonti possono mancare solo se dichiarato (principio di precauzione), ma devono esistere se indicate.
  for (const i of s.sicurezza?.interazioni ?? []) if (!['documentata', 'teorica'].includes(i.tipo)) err(d, `interazione: tipo non valido "${i.tipo}"`);
  for (const v of [...(s.sicurezza?.controindicazioni ?? []), ...(s.sicurezza?.interazioni ?? []), ...(s.sicurezza?.effettiAvversi ?? [])]) {
    controllaFonti('sicurezza', v.fonti, false);
  }
  controllaFonti('fontiNota', s.fontiNota, false);
  // Pagina Oncologia: ogni specie deve avere una voce di evidenza oncologica oppure dichiarare la lacuna.
  const voci = [...(s.ricerca?.composti ?? []), ...(s.ricerca?.meccanismi ?? []), ...(s.ricerca?.studi ?? []), ...(s.sicurezza?.controindicazioni ?? []), ...(s.sicurezza?.interazioni ?? []), ...(s.sicurezza?.effettiAvversi ?? [])];
  for (const v of voci) if ('onco' in v && v.onco !== true) err(d, 'il campo onco, se presente, deve valere true');
  const haOnco = (s.ricerca?.evidenzePerArea ?? []).some((e) => e.area === 'oncologico');
  const haLacuna = (s.lacune ?? []).some((l) => l.startsWith('Oncologia:'));
  if (!haOnco && !haLacuna) err(d, 'né evidenza oncologica né lacuna "Oncologia: ..." dichiarata');
  for (const t of s.termini ?? []) if (!slugTermini.has(t)) err(d, `termine di glossario inesistente: ${t}`);
}

if (errori.length) {
  console.error(`\nVerifica dati: ${errori.length} errori\n`);
  for (const e of errori) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log(`Verifica dati: OK (${specie.length} specie, ${fonti.length} fonti, ${glossario.length} termini)`);
