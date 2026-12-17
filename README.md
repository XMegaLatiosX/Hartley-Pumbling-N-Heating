# Hartley Plumbing & Heating — demo

Demo website for a UK plumbing & heating business (fictional company, Leeds).

```
npm install
npm run dev
```

- Everything that changes per client lives in `src/site.js` (name, phone, WhatsApp, Gas Safe number, prices, areas, reviews, FAQ).
- `src/components/Diagnose.jsx` — "What's it doing?": the visitor taps a symptom and gets a first thing to try, how urgent it is and a WhatsApp message already written.
- `src/components/Postcode.jsx` — "Do you cover my area?": checks the postcode prefix against `coverage` in `site.js`.
- Phone numbers are Ofcom drama numbers (0113 496 0xxx, 07700 900xxx), never assigned to anyone.
- Photos come from Unsplash (free licence).
