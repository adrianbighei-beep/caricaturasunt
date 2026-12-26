// Prețurile din ofertele PDF 2027. Se schimbă doar aici.
export type Model = { id: string; name: string; price: number; text: string; img: string; w: number; h: number; alt: string }
export const MODELS: Model[] = [
  { id: 'sketch', name: 'Sketch', price: 35, text: 'Doar fața, desen minimalist, ca la evenimente. Alb-negru.', img: 'sketch', w: 845, h: 1000, alt: 'Bărbat cu șapcă și ochelari, desenat din câteva linii negre' },
  { id: 'simpla', name: 'Simplă', price: 70, text: 'Doar fața, lucrată în detaliu. Alb-negru.', img: 'simpla', w: 707, h: 1000, alt: 'Femeie cu ochelari de soare, caricatură alb-negru detaliată' },
  { id: 'personalizata', name: 'Personalizată', price: 110, text: 'Cu temă aleasă de voi. Alb-negru.', img: 'personalizata', w: 707, h: 1000, alt: 'Bărbat cu rucsac pe munte, lângă indicatorul unei cabane' },
  { id: 'color-simpla', name: 'Color simplă', price: 130, text: 'Doar fața, lucrată în detaliu. Color.', img: 'color-simpla', w: 707, h: 1000, alt: 'Femeie blondă cu ochelari, caricatură color pe fond mov' },
  { id: 'color-personalizata', name: 'Color personalizată', price: 175, text: 'Color, cu un element de temă.', img: 'color-personalizata', w: 717, h: 1000, alt: 'Alpinist cu chitară și rucsac pe vârful unui munte, color' },
  { id: 'premium', name: 'Premium', price: 300, text: 'Color, cu fundal complex și decor pe tema aleasă.', img: 'premium', w: 749, h: 1000, alt: 'Cowboy călare în deșert, lângă un autobuz galben' },
]
export const FRAMES = [
  { id: 'fara', name: 'Fără ramă', lei: 0 }, { id: 'simpla', name: 'Ramă simplă', lei: 50 }, { id: 'paspartu', name: 'Ramă cu paspartu', lei: 110 },
]
export const PACKS = [
  { name: 'Silver', price: '590', time: '3 ore de desen live', clocks: [3], points: ['Caricaturi alb-negru, live', 'Coli personalizate cu nume sau logo', 'Carton A3 de 300 g'], fit: 'Potrivit pentru botezuri, aniversări, evenimente scurte' },
  { name: 'Gold', price: '890', time: '5 ore de desen live', clocks: [5], points: ['Tot ce include Silver', 'Cadou: caricatura color a mirilor sau a bebelușului (valoare 180 €)'], fit: 'Potrivit pentru nunți de 100–150 de invitați', best: true },
  { name: 'Bolerro', price: '1.190', time: '7 ore de desen live', clocks: [7], points: ['Tot ce include Gold', 'Colajul digital al serii, trimis a doua zi'], fit: 'Potrivit pentru nunți mari și petreceri lungi' },
  { name: 'Duo', price: '1.490', time: '5 ore, 2 caricaturiști', clocks: [5, 5], points: ['Două planșete, de două ori mai mulți invitați desenați', 'Coli personalizate cu nume sau logo'], fit: 'Potrivit pentru peste 200 de invitați' },
]
export const PHOTOS = [
  ['mireasa', 700, 843, 'Mireasă care râde în hohote lângă mire, cu planșeta de desen în mâini'],
  ['miri', 629, 899, 'Miri zâmbitori cu caricatura lor color, înrămată'],
  ['lacrimi', 750, 1000, 'Mireasă emoționată care își vede caricatura, alături de mire'],
  ['gradina', 539, 629, 'Adrian Bighei și doi miri, cu caricatura lor, într-un parc'],
  ['dans', 471, 749, 'Doi miri privesc amuzați caricatura primită la petrecere'],
  ['desen', 539, 629, 'Invitați care râd în timp ce privesc o caricatură'],
] as const
export const WEDDING = '/portfolio_category/caricaturi-nunti/', CUSTOM = '/portfolio_category/caricaturi-comanda/'
// Cabina foto: 40 € pe oră, între 3 și 6 ore.
export const BOOTH = { rate: 40, hours: [3, 4, 5, 6], url: '/cabina-foto/', phone: ['0726 223 210', '+40726223210'], email: 'info@cabinafotosunt.eu' }
/** Pozele din banda foto: [fișier, lățime, înălțime, descriere]. */
export const BOOTH_PICS: [string, number, number, string][] = [
  ['foto-peruci', 900, 598, 'Patru prietene cu peruci colorate și ochelari uriași'],
  ['foto-adrian', 800, 531, 'Invitați cu joben, urechi de iepure și evantai roz'],
  ['foto-pene', 600, 400, 'Invitați cu podoabă de pene și pălărie mov'],
  ['foto-ochelari', 700, 467, 'Trei colege se strâmbă cu ochelari de petrecere'],
  ['foto-majorat', 600, 400, 'Tineri veseli cu pălării la un majorat'],
  ['foto-nunta', 600, 400, 'Grup de invitați cu măști și pălării la nuntă'],
]
