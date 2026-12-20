# Manuale di Micologia

- Lingua: italiano, con parole italiane dove possibile.
- Regole di lavorazione: vedi il repository IstruzioniClaude (Sonnet scrive il codice; ricerche, grep e test ai sotto-agenti Haiku; Opus solo per decisioni chiave e firma finale dei diff).
- I repository BricolApp, ManualeClaude e ManualeClaude-contenuti sono solo modelli: non vanno modificati.
- Contenuti: mai citazioni, DOI, PMID o passi dei testi classici inventati. Ogni fonte moderna si verifica su PubMed; ciò che non si può verificare resta `"da-verificare"` con una nota. Le lacune si dichiarano nella scheda.
- Prima di concludere: `npm run typecheck` e `npm run build` senza errori.
- Meccanismi d'azione e bersagli molecolari (regola aggiunta dall'utente): ogni scheda deve avere in `ricerca.meccanismi` i meccanismi d'azione e, quando noti, i bersagli molecolari (recettori, enzimi, vie di segnale, per esempio TLR4, NF-κB, dectin-1), ciascuno con le fonti verificate e indicando se il dato è in provetta, animale o umano. Non si attribuiscono alla specie i meccanismi di composti purificati o di specie affini senza dirlo. Se nelle fonti verificate non c'è alcun meccanismo, resta `meccanismi: []` e si aggiunge in `lacune` una riga che inizia con «Meccanismi:». Vale per le schede nuove e, nel tempo, per quelle già pubblicate.
