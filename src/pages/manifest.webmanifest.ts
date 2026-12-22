import { base } from '../lib/dati';

export function GET() {
  const m = {
    name: 'Manuale di Micologia',
    short_name: 'Micologia',
    description: 'Manuale di micologia: funghi medicinali, tradizione e studi scientifici.',
    lang: 'it',
    start_url: base(),
    scope: base(),
    display: 'standalone',
    background_color: '#f4efe4',
    theme_color: '#2f4a37',
    icons: [
      { src: base('icona-192.png'), sizes: '192x192', type: 'image/png' },
      { src: base('icona-512.png'), sizes: '512x512', type: 'image/png' },
      { src: base('icona-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(m), { headers: { 'Content-Type': 'application/manifest+json' } });
}
