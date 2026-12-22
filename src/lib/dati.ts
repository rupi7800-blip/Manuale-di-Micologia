import fonti from '../data/fonti.json';
import glossario from '../data/glossario.json';
import vocabolari from '../data/vocabolari.json';
import type { Fonte, Specie, Termine } from './tipi';

const moduliSpecie = import.meta.glob<Specie>('../data/species/*.json', { eager: true, import: 'default' });

export const tutteLeSpecie: Specie[] = Object.values(moduliSpecie).sort((a, b) =>
  a.nomeScientifico.localeCompare(b.nomeScientifico, 'it'),
);

export const tutteLeFonti = fonti as Fonte[];
export const fontePerId = new Map(tutteLeFonti.map((f) => [f.id, f]));

export const vocab = vocabolari;
export type ChiaveArea = keyof typeof vocabolari.aree;

const terminiArea: Termine[] = Object.entries(vocabolari.aree).map(([slug, a]) => ({
  slug,
  termine: a.nome,
  categoria: 'area',
  definizione: a.definizione,
}));

export const tuttiITermini: Termine[] = [...(glossario as Termine[]), ...terminiArea].sort((a, b) =>
  a.termine.localeCompare(b.termine, 'it'),
);
export const terminePerSlug = new Map(tuttiITermini.map((t) => [t.slug, t]));

export const etichettaCategoria: Record<string, string> = {
  ...vocabolari.categorieGlossario,
  area: "Aree d'applicazione",
};

/** Aree toccate da una specie (usi tradizionali + evidenze moderne). */
export function areeDi(s: Specie): string[] {
  const set = new Set<string>();
  s.tradizioni.forEach((t) => t.usi.forEach((u) => u.aree.forEach((a) => set.add(a))));
  s.ricerca.evidenzePerArea.forEach((e) => set.add(e.area));
  return [...set];
}

/** Livello massimo di evidenza tra le aree della specie. */
export function evidenzaMassima(s: Specie): string {
  const rango = (k: string) => (vocabolari.evidenza as Record<string, { rango: number }>)[k]?.rango ?? 0;
  const haUsi = s.tradizioni.some((t) => t.usi.length > 0);
  if (s.ricerca.evidenzePerArea.length === 0 && !haUsi) return 'nessuna';
  return s.ricerca.evidenzePerArea.reduce((m, e) => (rango(e.livello) > rango(m) ? e.livello : m), 'tradizionale');
}

/** Slug di tutti i termini collegati a una specie (glossario, composti, aree). */
export function terminiDi(s: Specie): string[] {
  return [...new Set([...s.termini, ...s.ricerca.composti.map((c) => c.slug), ...areeDi(s)])];
}

export function specieDelTermine(slug: string): Specie[] {
  return tutteLeSpecie.filter((s) => terminiDi(s).includes(slug));
}

/** Tutti gli id fonte citati da una specie, nell'ordine di prima comparsa. */
export function fontiCitate(s: Specie): string[] {
  const ids: string[] = [];
  const add = (l: string[]) => l.forEach((i) => ids.includes(i) || ids.push(i));
  add(s.fontiNota ?? []);
  s.tradizioni.forEach((t) => { add(t.fonti ?? []); t.usi.forEach((u) => add(u.fonti ?? [])); });
  s.ricerca.composti.forEach((c) => add(c.fonti ?? []));
  s.ricerca.meccanismi.forEach((m) => add(m.fonti ?? []));
  s.ricerca.studi.forEach((m) => add(m.fonti ?? []));
  s.ricerca.evidenzePerArea.forEach((m) => add(m.fonti ?? []));
  s.sicurezza.controindicazioni.forEach((m) => add(m.fonti ?? []));
  s.sicurezza.interazioni.forEach((m) => add(m.fonti ?? []));
  s.sicurezza.effettiAvversi.forEach((m) => add(m.fonti ?? []));
  return ids;
}

export const base = (percorso = ''): string => {
  const b = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${b}/${percorso.replace(/^\//, '')}`;
};
