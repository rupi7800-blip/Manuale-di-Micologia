# Manuale di Micologia
### Funghi Medicinali, Tradizioni Orientali e Ricerca Moderna

Sito statico di consultazione sui funghi medicinali. Ogni scheda separa la **tradizione** (MTC, Kampo, ecc.) dalla **ricerca moderna** e rimanda a fonti tracciabili: testi classici da una parte, letteratura scientifica con DOI e PMID dall'altra.

> Uso informativo. Il manuale non sostituisce il parere del medico.

Stack: [Astro](https://astro.build) + TypeScript, CSS semplice (chiaro/scuro), ricerca locale con MiniSearch. Nessun backend.

## Avvio in locale

```bash
npm install
npm run dev          # http://localhost:4321
npm run verifica     # controlla i dati (fonti, glossario, vocabolari)
npm run typecheck    # astro check
npm run build        # verifica dati + build statica in dist/
npm run preview
```

Richiede Node 22 o superiore.

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/data/species/*.json` | Una scheda per specie (il nome file è lo `slug`) |
| `src/data/fonti.json` | Bibliografia: fonti antiche e moderne, con stato di verifica |
| `src/data/glossario.json` | Termini MTC, composti, concetti |
| `src/data/vocabolari.json` | Tradizioni, aree d'applicazione, forme, livelli di evidenza |
| `src/lib/` | Tipi TypeScript e funzioni di accesso ai dati |
| `src/components/` | Citazioni numerate, etichetta di evidenza |
| `src/pages/` | Elenco con ricerca e filtri, scheda specie (a tab), glossario, fonti, metodo |
| `scripts/verifica-dati.mjs` | Validazione dei dati a build-time |
| `.github/workflows/deploy.yml` | Deploy su GitHub Pages |

## Aggiungere una specie

1. **Prima le fonti.** Aggiungi in `src/data/fonti.json` ogni riferimento che userai.
   - Fonte moderna: cerca l'articolo su PubMed, copia autori, titolo, rivista, DOI e PMID e metti `"verifica": "pubmed"`.
   - Fonte non indicizzata o antica: usa `"verifica": "da-verificare"` e una `nota` su cosa controllare. **Non inventare mai citazioni, capitoli o DOI.**
2. Crea `src/data/species/<slug>.json` copiando una scheda esistente (vedi il tipo `Specie` in `src/lib/tipi.ts`).
3. Ogni uso tradizionale, meccanismo, studio e livello di evidenza deve avere almeno una fonte (`fonti: [...]`). Solo in *Sicurezza* si può omettere, e la scheda mostra «principio di precauzione».
4. Se la fonte non c'è, scrivilo in `lacune` (appare come «Da completare»).
5. Aggiungi i termini nuovi in `glossario.json`: la scheda e l'indice incrociato si aggiornano da soli.
6. Esegui `npm run build`: se un dato è incoerente la build si ferma e indica dove.

### Livelli di evidenza
`tradizionale` · `preclinica` · `clinica-preliminare` · `clinica-moderata` · `clinica-solida` (definizioni in `vocabolari.json` e nella pagina *Metodo*).

## Deploy su GitHub Pages

1. Su GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Fai push sul branch `main`: il workflow esegue verifica dati, typecheck e build, poi pubblica.
3. L'indirizzo sarà `https://<utente>.github.io/<repository>/`. `SITE_URL` e `BASE_PATH` sono impostati dal workflow, quindi non serve configurare nulla. Se il repository si chiamasse `<utente>.github.io`, il sito starebbe alla radice: in quel caso imposta `BASE_PATH: /` nel workflow.

## Stato dei contenuti

Catalogo attuale: 201 specie (*Ganoderma lucidum*, *Hericium erinaceus*, *Ophiocordyceps sinensis*, *Cordyceps militaris*, *Trametes versicolor*, *Inonotus obliquus*, *Sanghuangporus sanghuang*, *Antrodia cinnamomea*, *Grifola frondosa*, *Lentinula edodes*, *Agaricus subrufescens*, *Wolfiporia cocos*, *Polyporus umbellatus*, *Tremella fuciformis*, *Pleurotus ostreatus*, *Sparassis crispa*, *Flammulina velutipes*, *Auricularia auricula-judae*, *Lignosus rhinocerotis*, *Morchella esculenta*, *Schizophyllum commune*, *Fomitopsis officinalis*, *Fomes fomentarius*, *Trametes robiniophila* (Huaier), *Trametes hirsuta*, *Trametes gibbosa*, *Trametes lactinea*, *Trametes elegans*, *Armillaria mellea*, *Fomitopsis betulina* (*Piptoporus betulinus*), *Laetiporus sulphureus*, *Pycnoporus sanguineus*, *Amanita muscaria* e *Psilocybe cubensis* (queste ultime due come schede di sicurezza e di normativa, senza indicazioni d'uso); *Agaricus bisporus* e *Pleurotus eryngii*, *Phellinus igniarius*, *Ganoderma applanatum* e *Ganoderma tsugae*; *Fomitopsis pinicola*, *Boletus edulis* e *Coprinus comatus*; *Ganoderma sinense*, *Tricholoma matsutake* e *Volvariella volvacea*; *Cantharellus cibarius*, *Lactarius deliciosus* e *Pleurotus citrinopileatus*; *Pleurotus pulmonarius*, *Cordyceps cicadae* e *Dictyophora indusiata*; *Pholiota adiposa* e *Pholiota nameko*; *Lentinus tuber-regium*, *Xylaria nigripes* e *Calvatia gigantea*; *Inonotus linteus* e *Agrocybe aegerita* (la scheda di *Polyporus umbellatus* è stata ampliata con la tradizione cinese e kampo e i dati preclinici); *Hypsizygus marmoreus*, *Stropharia rugosoannulata* e *Auricularia polytricha*; *Pleurotus djamor*, *Inonotus hispidus* e *Sanghuangporus baumii*; *Irpex lacteus*, *Cerrena unicolor* e *Macrolepiota procera*; *Agaricus campestris* e *Amanita phalloides* (quest'ultima come scheda di sicurezza, senza indicazioni d'uso); *Paxillus involutus* (scheda di sicurezza, senza indicazioni d'uso); *Cetraria islandica* (lichene); *Lobaria pulmonaria* (lichene) e *Lycoperdon perlatum* (con i rischi dell'inalazione delle spore); *Usnea* (scheda di genere, con l'epatotossicità dell'acido usnico, senza indicazioni d'uso); *Evernia prunastri* (lichene, con l'allergia da contatto all'oakmoss) e *Cladonia rangiferina* (lichene delle renne, con i radionuclidi della catena lichene-renna-uomo); *Xanthoria parietina* (lichene giallo, con la parietina e dati solo preclinici) e *Termitomyces albuminosus* e *T. clypeatus* (funghi dei termitai, dati preclinici); *Lenzites betulinus* (fungo della carie delle latifoglie, dati preclinici) e *Coprinopsis atramentaria* (scheda di sicurezza: reazione simile al disolfiram con l'alcol, senza indicazioni d'uso); *Hypholoma fasciculare* (scheda di sicurezza: fungo tossico, senza indicazioni d'uso) e *Tuber melanosporum* (tartufo nero, dati preclinici su glicemia e affaticamento), *Shiraia bambusicola* (stroma del bambù, dati preclinici su glicemia e macrofagi), *Phallus impudicus* (uso popolare nell'Europa orientale, dati in provetta) ed *Engleromyces goetzei* (engleromicina in provetta, tricoteceni da verificare), *Monascus purpureus* (riso rosso fermentato: studi clinici sui lipidi e rischi), *Cryptoporus volvatus* (uso tradizionale respiratorio, dati preclinici) e *Omphalotus olearius* (fungo tossico, senza indicazioni d'uso), *Saccharomyces boulardii* (lievito probiotico), *Tricholoma equestre* (dibattito sulla sicurezza, non medicinale) e *Umbilicaria esculenta* (lichene, solo dati preclinici), *Hericium coralloides* (solo dati preclinici), *Polyporus squamosus* (solo dati preclinici), *Tolypocladium ophioglossoides* (solo dati preclinici), *Lentinus squarrosulus* (solo dati preclinici), *Tremella mesenterica* (un solo studio sull'uomo, senza efficacia), *Hypsizygus ulmarius* (solo dati preclinici), *Agaricus sylvaticus* (studi clinici piccoli e di supporto) *Craterellus cornucopioides* (solo dati preclinici e un caso clinico), *Bjerkandera adusta* (scheda di sicurezza: allergene e patogeno, senza indicazioni d'uso), *Tuber indicum* (tartufo nero cinese, dati preclinici), *Terfezia claveryi* (tartufo del deserto, tradizione da interviste), *Usnea barbata* (lichene, con l'epatotossicità dell'acido usnico), *Ganoderma resinaceum* (triterpenoidi, dati preclinici), *Funalia trogii* (enzimi ligninolitici, senza studi sull'uomo), *Lentinus tigrinus* (solo dati preclinici), *Laccaria laccata* (accumulo di metalli e radiocesio), *Suillus granulatus* (polifenoli citotossici in provetta) *Aleuria aurantia* (lectina AAL, uso di laboratorio), *Aspergillus oryzae* (koji, alimento fermentato con rischio di aflatossine nei ceppi non verificati), *Rhizopus oligosporus* (tempeh), *Albatrellus confluens* (composti isolati, dati preclinici oncologici), *Lepista sordida* (solo dati preclinici), *Peltigera canina* (lichene, solo dati di laboratorio), *Hydnum repandum* (commestibile, repandiolo citotossico in provetta), *Sarcodon imbricatus* (polisaccaridi sul topo, cadmio), *Elaphomyces granulatus* (tartufo dei cervi, arsenico), *Gloeophyllum trabeum* (fungo della carie del legno, solo dati di laboratorio) e *Hypogymnia physodes* (lichene, acidi fisodici in provetta), *Monascus ruber* (riso rosso e pigmenti, rischio di citrinina secondo il ceppo), *Trametes pubescens* (fungo degli enzimi, solo dati di laboratorio) e *Calocybe gambosa* (prugnolo, solo dati chimici e di sicurezza), *Termitomyces eurrhizus* (fungo dei termitai, tallio), *Trametes villosa* (solo enzimi, nessun uso medicinale), *Terfezia boudieri* (tartufo del deserto, dati preclinici) *Russula virescens* (commestibile, polisaccaridi in provetta), *Termitomyces microcarpus* (fungo dei termitai, uso medicinale locale), *Gloeophyllum sepiarium* (non commestibile, dati tecnici), *Leccinum scabrum* (boleto della betulla, contaminanti) *Ramaria botrytis* (corallo, dati preclinici), *Imleria badia* (boleto baio, contaminanti), *Leccinum aurantiacum* (boleto rosso, mercurio e radionuclidi) *Kuehneromyces mutabilis* (fungo del legno, dati preclinici), *Phaeolus schweinitzii* (marciume bruno, derivati dell'hispidina in provetta), *Trichaptum abietinum* (fungo del legno morto, dati preclinici) e *Lycoperdon pyriforme* (vescia, rischio da inalazione delle spore), *Neolentinus lepideus* (commestibile coreano e messicano, dati preclinici su lipidi e immunità), *Postia placenta* (carie bruna, una proteina ricombinante in provetta) e *Tyromyces chioneus* (fungo del legno, un cadinano anti-HIV-1 in provetta), *Tolypocladium inflatum* (produttore di ciclosporina; peptaibol citotossici in provetta), *Ganoderma cochlear* (meroterpenoidi su RyR2, Cav3 e FPR2), *Lactarius volemus* (polisaccaridi nel topo; un caso clinico di pancreatite), *Russula delica* (lectina e ribonucleasi in provetta; cadmio) e *Phlebopus portentosus* (boleto coltivato; alcaloidi e polisaccaride in provetta), *Craterellus tubaeformis* (cantarello invernale; un piccolo studio sull'uomo sulla vitamina D2), *Gomphus clavatus* (polisaccaridi nel topo; cadmio), *Ramaria flava* (estratti citotossici in provetta; da non confondere con *R. flavo-brunnescens*) e *Xerocomellus chrysenteron* (lectina XCL; accumulo di metalli), *Lactarius deterrimus* (estratti in provetta e nel ratto diabetico; metalli), *Russula cyanoxantha* (polisaccaridi in provetta; metalli) e *Amanita rubescens* (scheda di sicurezza: rubescenslisina, rischio di scambio, mercurio), *Tricholoma terreum* (scheda di sicurezza: tossicità contestata, triterpenoidi in provetta) e *Leucopaxillus giganteus* (clitocina e polisaccaride LGP, dati preclinici), *Sparassis latifolia* (polisaccaridi SLP, dati preclinici) e *Sanghuangporus vaninii* (polisaccaridi, inoscavin A, davallialactone; dati preclinici e di tossicità animale), *Agaricus arvensis* (lectina, estratto sul ratto; accumulo di metalli), *Suillus grevillei* (bolegrevilolo B e C; accumulo di metalli), *Boletus aereus* (polisaccaridi; dati preclinici e mercurio), *Albatrellus ovinus* (derivati della grifolina, TRPV1; uno studio cosmetico sull'uomo), *Sarcodon aspratus* (polisaccaridi su metabolismo, polmone e stomaco nel topo), *Chroogomphus rutilus* (osso, cinetosi, glicemia, esculetina; solo dati preclinici), *Ganoderma pfeifferi* (triterpeni antivirali e ganomicine antimicrobiche, solo provetta e ratto), *Trametes suaveolens* (olio volatile citotossico e antinfiammatorio, solo provetta), *Phellinus pini* (polvere ipolipemizzante nel ratto, polisaccaridi nell'influenza del topo, sesquiterpenoidi su spike-ACE2; solo preclinico), *Phellinus ribis* (polisaccaridi neurotrofici e derivati solfatati antiangiogenici; solo preclinico), *Amauroderma rugosum* (estratti gastroprotettivi nel ratto e colite nel topo; solo preclinico), *Antrodia salmonea* (brodo di fermentazione antitumorale nel topo nudo; solo preclinico), *Pleurotus ferulae* (estratti ipolipemizzanti e vaccini a cellule dendritiche nel topo; solo preclinico), *Ganoderma lingzhi* (triterpenoidi epatoprotettivi nel topo; un caso clinico di epatite). Nuovo ambito «Osso»: dati preclinici su osteoclasti e riassorbimento osseo aggiunti alle schede di 24 specie, con riserve sui composti isolati.

Le citazioni moderne con PMID sono state controllate su PubMed (le schede aggiunte per ultime con verifica a campione); i testi classici e i compendi sono marcati «da verificare» finché non si confrontano con un'edizione di riferimento. Le lacune note sono elencate in ciascuna scheda.

**Oncologia.** La pagina `/oncologia/` raccoglie in modo automatico le voci contrassegnate `onco: true` (studi, composti, meccanismi, cautele di sicurezza) e l'evidenza di area «oncologico» di ogni specie. Il validatore richiede che ogni specie abbia una voce di evidenza oncologica oppure una lacuna dichiarata che inizi con «Oncologia:».

**Da aggiungere**: le specie del primo elenco sono tutte coperte. Dal censimento PubMed (conteggi indicativi, da ricontrollare) le candidate più studiate sono ora tutte presenti. *Coprinopsis atramentaria* solo come nota di sicurezza. Si aggiungono solo su conferma.

## Elenco di riferimento delle specie

`docs/elenco-specie-fungine.txt` contiene l'elenco fornito dal committente (530 voci numerate, per gruppi tassonomici) di specie fungine medicinali, terapeutiche ed etnomicologiche. È un **promemoria di lavoro, non una fonte**: i nomi, i sinonimi e le note non sono verificati e diverse voci sono specie tossiche o psicoattive incluse solo per interesse storico o tossicologico. Le schede si creano a gruppi, con ricerca su PubMed.
