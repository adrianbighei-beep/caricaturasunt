# caricaturasunt.eu, versiunea nouă

Site de prezentare pentru caricaturistul Adrian Bighei: portofoliu, oferte 2027, cabina foto, recenzii și cereri prin WhatsApp sau email. Este o copie separată; site-ul actual nu este modificat.

Repository-ul trebuie să rămână **privat**: componentele React Bits din `src/react-bits` nu pot fi redistribuite (MIT + Commons Clause).

## Pornire

```bash
npm ci
```

```bash
npm run build
```

```bash
npx vite preview
```

- `npm run check` verifică linkurile, titlurile, imaginile și formularul în `dist`. `npm run check -- --release` cere și datele firmei.
- `node scripts/preview.mjs` face varianta de previzualizare, într-o singură pagină, în `preview/`.

## Unde se schimbă lucrurile

| Ce | Unde |
|---|---|
| Prețuri și pachete, cabina foto | `src/offers.ts` |
| Telefon, email, rețele, datele firmei | `src/config.ts` |
| Lucrări, categorii, recenzii | `content/*.json` |
| Pagini și texte | `src/pages.tsx`, `src/offer-parts.tsx` |
| Confidențialitate, termeni | `src/legal.tsx` |
| Culori și aspect | `src/index.css` (`--lime`, `--ink`) |
| Animații | `src/motion.ts`, `src/lift.ts`, `src/plane.ts`, `src/zoom.ts` |
| Vedetele de pe prima pagină (nume, loc, an) | `VIPS` în `src/pages.tsx`, pozele în `public/stele/vip-*.webp` |
| Banda „Vedete desenate” | `STARS` în `src/pages.tsx` |
| Caricaturile care plutesc în panoul negru | `src/sky.ts`, desenele în `public/stele/v*.webp` |
| Autoportretul din meniu | `public/stele/adrian-color.webp`, `public/stele/adrian-tus.svg` |
| Bancnotele cu prețuri | `src/islands/Bill.tsx` |
| Fotografii | `public/img`, `public/oferte` |

## Înainte de lansare

1. Completează datele firmei și verifică paginile legale cu un specialist.
2. Pe Vercel, setează variabilele din `.env.example` (`RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, opțional `VITE_GA_ID`). Cheile nu se pun niciodată în cod.
3. Paginile au `noindex` până când setezi `SITE_LIVE=1` la build.
