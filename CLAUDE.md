# THE FISHERMEN — οδηγίες για το Claude Code

@AGENTS.md

## Τι είναι

Το site του THE FISHERMEN (https://www.thefishermen.gr), ενός ποδοσφαιρικού project με αναλύσεις, scouting και recruitment, κυρίως για την ελληνική Super League. Το περιεχόμενο γράφεται στο Sanity Studio (`/studio`) και το site το διαβάζει από εκεί.

- Repo: https://github.com/PanosGkritz/the-fishermen (δημόσιο), branch `master`
- Τοπικός φάκελος: `C:\Users\grija\fishermen` (Windows)
- Deploy: Vercel, αυτόματα με κάθε push στο `master`
- Social: Instagram @thefsrmen, X @thefishermen_, TikTok @thefsrmen. Δημόσιο email: thefishermen2026@gmail.com

Περιεχόμενο: αναλύσεις παικτών, αγώνων και ομάδων, άρθρα στρατηγικής, scouting reports σε μορφή «Case #N» και posts για τα social. Στόχος: 1 post στο Instagram την εβδομάδα και 1 άρθρο στο site κάθε 15 μέρες.

## Πώς δουλεύουμε

- Μίλα μου στα ελληνικά, απλά και σύντομα. Ένα βήμα τη φορά.
- Πριν αλλάξεις αρχείο, πες μου ποιο αρχείο αλλάζεις και γιατί. Μετά δείξε μου τι άλλαξε (diff).
- Μην κάνεις `git push` χωρίς να με ρωτήσεις. Το push ανεβάζει το site live.
- Πριν από κάθε commit τρέξε `npm run lint` και `npm run build`. Αν αποτύχει κάποιο, το διορθώνουμε πριν το push.
- Μην πειράζεις, εμφανίζεις ή κάνεις commit αρχεία `.env*`. Δεν βάζουμε tokens ή κλειδιά μέσα στον κώδικα, γιατί το repo είναι δημόσιο.
- Design: καθαρό και φυσικό, να μη θυμίζει AI template. Λίγα bold, χωρίς υπερβολικά gradients και emoji.
- Μικρές, στοχευμένες αλλαγές. Καμία νέα βιβλιοθήκη αν κάτι που υπάρχει ήδη κάνει τη δουλειά.
- Λίστες που θα διαβάσω στο κινητό: μικρές και αριθμημένες, όχι πίνακες.
- Μην πειράζεις το block ανάμεσα στα `BEGIN/END:nextjs-agent-rules` στο `AGENTS.md`. Το ξαναγράφει το `next dev`.

## Stack

- Next.js 16.4 (App Router) με React 19 και TypeScript. Διάβασε το `AGENTS.md`: η έκδοση αυτή έχει αλλαγές σε σχέση με όσα ξέρεις.
- Στο `next.config.ts` είναι ενεργά τα `cacheComponents` και `partialPrefetching`.
- Tailwind CSS v4 μέσω `@tailwindcss/turbopack`. Στυλ στο `app/globals.css`.
- Sanity v5 + `next-sanity`. Το Studio φορτώνει στο `app/studio/[[...tool]]/page.tsx`.
- Fonts: Geist και Geist Mono (`app/layout.tsx`).
- Υπάρχει και το `styled-components` στα dependencies.
- Κείμενα άρθρων ως Portable Text (`@portabletext/react`), εικόνες μέσω `@sanity/image-url`.

## Εντολές

```
npm run dev      # τοπικά στο http://localhost:3000 (ή 3001 αν η 3000 είναι πιασμένη)
npm run lint
npm run build
```

Συνήθης ροή Git:

```
git status
git add .
git commit -m "Περιγραφικό μήνυμα"
git pull --rebase origin master   # αν απορριφθεί το push
git push origin master
```

## Δομή

- `app/page.tsx`: αρχική σελίδα
- `app/analysis/`: αναλύσεις. Το `ofi/page.tsx` είναι στατικό άρθρο γραμμένο κατευθείαν στον κώδικα, όχι στο Sanity.
- `app/scouting/`: `players/` (προφίλ παικτών), `player-analysis/`, `reports/` (scouting reports)
- `app/recruitment/`: recruitment και `market-opportunities/`
- `app/articles/[slug]/page.tsx`: σελίδα άρθρου (`post`), με Portable Text renderer για εικόνες και βίντεο
- `app/about/`, `app/contact/`
- `app/components/`: `SiteHeader.tsx`, `SiteFooter.tsx`
- `sanity/env.ts`: διαβάζει `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` και `NEXT_PUBLIC_SANITY_API_VERSION` από το `.env.local`
- `sanity/lib/client.ts`: client χωρίς token, με `useCdn: true`
- `sanity/lib/queries.ts`: όλα τα GROQ queries (`defineQuery`)
- `sanity/schemaTypes/`: τα schemas
- `sanity/structure.ts`: το μενού του Studio

Οι σελίδες φέρνουν δεδομένα με `client.fetch(...)` μέσα σε server components. Το `sanityFetch` και το `SanityLive` (`sanity/lib/live.ts`) υπάρχουν στον κώδικα αλλά δεν χρησιμοποιούνται ακόμα.

## Schemas του Sanity

- `post` (Article): `title`, `slug`, `excerpt` (έως 250 χαρακτήρες), `author` → author, `categories` → category, `mainImage` (alt), `gallery`, `videoUrl`, `section`, `analysisCategory`, `recruitmentCategory`, `featured`, `publishedAt`, `body`
  - `section`: `analysis`, `scouting` ή `recruitment`
  - `analysisCategory` (μόνο όταν section = analysis): `teamAnalysis`, `matchAnalysis` ή `dataPerformance`
  - `recruitmentCategory` (μόνο όταν section = recruitment): `recruitmentAnalysis` ή `marketOpportunities`
- `blockContent`: κείμενο (normal, h1–h4, blockquote, bullet λίστες, strong/em, link), `image` (alt, caption) και `video` (αρχείο `video/*` με caption)
- `player`: `name`, `slug`, `photo`, `club`, `league`, `primaryPosition`, `secondaryPositions`, `dateOfBirth`, `nationality`, `preferredFoot`, `heightCm`, `playerStatus`, `lastScoutedAt`, `profileNotes`
- `scoutingReport`: σχετίζεται με `player`. Έχει `strengths`, `weaknesses`, `developmentAreas`, `roleFit`, `recommendation`, `ratings` (technical, tactical, physical, mental), `body` κ.ά.
- `playerAnalysis`: σχετίζεται με `player`. Έχει `analysisType`, `body`, `featured` κ.ά.
- `category`, `author`

Όταν αλλάζεις ένα schema, έλεγξε και το αντίστοιχο query στο `queries.ts` και τη σελίδα που το εμφανίζει. Πριν από την αλλαγή, πες μου τι θα πάθει το περιεχόμενο που υπάρχει ήδη, π.χ. αν ένα πεδίο σβήνεται ή μετονομάζεται. Ένα νέο query μπαίνει στο `queries.ts`, όχι μέσα στη σελίδα.

## Περιορισμοί

- Το Sanity είναι στο Free plan και θα μείνει εκεί, δεν θέλω μηνιαία χρέωση. Δεν προτείνουμε λύσεις που χρειάζονται Growth plan, όπως private dataset, Comments, Tasks ή Scheduled drafts.
- Το dataset είναι δημόσιο. Ό,τι γίνεται publish μπορεί να το διαβάσει οποιοσδήποτε.
- Τα αρχεία βίντεο τρώνε το δωρεάν όριο αποθήκευσης και bandwidth. Για μεγάλα βίντεο προτιμάμε το `videoUrl` αντί για upload.
- Βίντεο από τηλεοπτικές μεταδόσεις (π.χ. Magenta TV) θέλουν άδεια χρήσης. Ένα disclaimer δεν αρκεί.

## Στυλ περιεχομένου

- Instagram captions: ενότητες με emoji ως επικεφαλίδες, στα ελληνικά και στα αγγλικά, έως 2.200 χαρακτήρες (μέτρα τους πριν τα δώσεις), συγκεκριμένα συμπεράσματα με τα δεδομένα του παίκτη, και branded footer στο τέλος. Τα emoji επιτρέπονται μόνο στα captions, όχι στο site.
- Ορολογία scouting: xG, xA, half-space creator, advanced 8, pressing, carry, big chances created.
- Γραφήματα (radar/pizza, συγκρίσεις παικτών): matplotlib σε 1080×1080 για το Instagram.
- Άρθρα αναλύσεων: στο τέλος, σύντομο συμπέρασμα σε τρεις προτάσεις.

## Εργαλεία σε αυτό το laptop

- Agent Reach (`agent-reach`): YouTube (υπότιτλοι από highlights και συνεντεύξεις), GitHub και web, για έρευνα πριν από ένα scouting report. Reddit, X και Instagram ενεργοποιούνται με `agent-reach add <channel>`, αλλά ρώτα με πρώτα.
- Ponytail plugin: `/ponytail-review` πριν από commit, `/ponytail-audit` για όλο το site.

## Εκκρεμότητες

- Δεν έχει δοκιμαστεί ακόμα στην πράξη αν το inline video ανεβαίνει στο Studio και παίζει σε δημοσιευμένο άρθρο.
- Το `app/analysis/ofi/page.tsx` είναι hardcoded. Ίσως αξίζει να μεταφερθεί στο Sanity ως `post`.
- Το `README.md` είναι ακόμα το default του create-next-app.
