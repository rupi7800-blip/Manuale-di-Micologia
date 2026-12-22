export type Verifica = 'pubmed' | 'da-verificare';

export interface Fonte {
  id: string;
  tipo: 'antica' | 'moderna';
  categoria: string;
  citazione: string;
  anno: string;
  doi?: string;
  pmid?: string;
  url?: string;
  verifica: Verifica;
  nota?: string;
}

export interface Termine {
  slug: string;
  termine: string;
  categoria: 'mtc' | 'composto' | 'concetto' | 'area';
  scritto?: string;
  definizione: string;
}

export interface UsoTradizionale {
  uso: string;
  aree: string[];
  fonti: string[];
}

export interface Tradizione {
  tradizione: string;
  sintesi: string;
  fonti?: string[];
  usi: UsoTradizionale[];
  concettiMtc?: {
    natura: string;
    sapore: string;
    meridiani: string[];
    azioni: string[];
    note?: string;
  };
}

export interface Voce {
  testo: string;
  fonti: string[];
  /** Voce che riguarda i tumori o i pazienti oncologici: compare nella pagina Oncologia. */
  onco?: boolean;
}

export interface Specie {
  slug: string;
  nomeScientifico: string;
  autoreTassonomico: string;
  famiglia: string;
  sinonimi: { nome: string; nota?: string }[];
  nomiComuni: {
    it: string[];
    en: string[];
    zh: { hanzi: string; pinyin: string }[];
    ja: { scrittura: string; romaji: string }[];
  };
  notaTassonomica?: string;
  fontiNota?: string[];
  lacune?: string[];
  sintesi: string;
  ecologia: { habitat: string; substrato: string; distribuzione: string; coltivazione?: string };
  partiUsate: { parte: string; nota: string }[];
  forme: string[];
  tradizioni: Tradizione[];
  ricerca: {
    composti: { slug: string; nome: string; classe: string; note: string; fonti?: string[]; onco?: boolean }[];
    meccanismi: Voce[];
    studi: { tipo: 'in-vitro' | 'animale' | 'umano' | 'revisione'; sintesi: string; fonti: string[]; onco?: boolean }[];
    evidenzePerArea: { area: string; livello: string; sintesi: string; fonti: string[] }[];
    limiti: string[];
  };
  sicurezza: {
    sintesi: string;
    controindicazioni: Voce[];
    interazioni: (Voce & { tipo: 'documentata' | 'teorica' })[];
    effettiAvversi: Voce[];
    note?: string;
  };
  termini: string[];
}
