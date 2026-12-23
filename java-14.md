# RideShare — Java 14

## Çfarë ndërtova
[Ne kete jave shtova testet automatike per pranimin e kerkesave, kontrollimin e vendeve te lira dhe kontrollimin e lejeve te shoferit.
Krijova nje dege te veçante ne Neon me emrin java-14-test, ku testova funksionin e pranimit me te dhena fiktive, pa ndikuar ne te dhenat ekzistuese.
Gjithashtu konfigurava GitHub Actions, perditesova README dhe testova aplikacionin e publikuar ne Vercel.] Çfarë ndryshova nga Java 13 dhe përse?

## Prova 1 — Testet dhe ndërtimi
[Skedari i testimit: aplikacioni/tests/pranim.test.mjs
Logjika e izoluar: aplikacioni/src/lib/pranimi.mjs
Commit-i fillestar: 9d71f8a
Commit-i i testuar: cea2d4c9c9f50e595d016189a635521d07829f44
Komanda: npm test
Rezultati: 3 teste kaluan, 0 deshtuan.
Komanda: npm run build
Rezultati: Ndertimi perfundoi me sukses.] Skedari i testit, komanda, commit-i i testuar dhe rezultati i npm run build.

| Rasti | Gjendja dhe veprimi | Pritshmeria | Rezultati real pas rileximit | Niveli i proves |
| --- | --- | --- | --- | --- |
| 1 · Pranimi i vlefshem | Dritoni pranon K2 ne U7 me 1 vend te lire. | 200, e pranuar, 0 vende. | 200 ne test; ne SQL e pranuar dhe 0 vende. | Test i izoluar dhe SQL |
| 2 · Vendi i fundit eshte zene | Dritoni pranon K1 dhe pastaj K2 ne U7. | K1 pranohet, K2 merr 409 dhe mbetet ne pritje. | 409 ne test; ne SQL K1 e pranuar, K2 ne pritje dhe 0 vende. | Test i izoluar dhe SQL |
| 3 · Shoferi tjeter nuk ka leje | Beni nga U9 provon te pranoje K2 ne U7. | 403, ne pritje, 1 vend. | 403 ne test; ne SQL ndaluar, ne pritje dhe 1 vend. | Test i izoluar dhe SQL |

[Testi i pare dhe testi i dyte.Largova perkohesisht rreshtin udhetimi.vende--;. Ne testin e pare pritej 0 vende, por rezultati ishte 1. Ne testin e dyte pritej kodi 409, por rezultati ishte 200. Testi i trete kaloi.  Pas rikthimit te rreshtit, te tri testet kaluan me sukses.
Deshmite:
![Gabimi i pare](provat/java-14/java14-gabimi.png)
![Gabimi i dyte](provat/java-14/java14-gabimii.png)
![Testet pas rregullimit](provat/java-14/java14-testet.png)] Cili test e kapi gabimin e përkohshëm? Çfarë pritej dhe çfarë ndodhi? Çfarë tregoi ritestimi?
[ Ekzekutova npm ci, npm test dhe npm run build. Te gjitha perfunduan me sukses. Kontrollova gjithashtu GitHub Actions. Vendimi per publikimin ishte manual, pasi kontrollova rezultatet. Kontrollet ne GitHub Actions u ekzekutuan automatikisht. Skedari i CI: .github/workflows/ci.yml .
 Rezultati i CI: Success.
Lidhja me ekzekutimin e CI: https://github.com/diellazogjani/rideshare-mobile/actions/runs/51451676973
Kontrolli i sigurise: Perditesova Next.js ne versionin 16.5.3. Pas perditesimit, npm audit raportoi 0 cenueshmeri dhe testet kaluan perseri.] Si e kontrollova versionin para publikimit? Shënoj nëse vendimi ishte manual ose automatik. Lidhja me ekzekutimin e CI, nëse ka.

## Prova 2 — Demonstrimi publik
[Adresa publike: https://rideshare-mobile-s6jw.vercel.app
Commit-i i publikuar: cea2d4c9c9f50e595d016189a635521d07829f44
Pajisja: iPhone 15 Pro Max dhe laptop.
Shfletuesi: Safari ne telefon dhe Google Chrome ne laptop.
Qasja publike: Faqja u hap pa pasur nevoje per llogari ne Vercel.
Problemi gjate publikimit: Kyçja me GitHub nuk funksiononte per shkak te nje problemi me adresen e ridrejtimit. Problemin e zgjidha duke krijuar nje OAuth App te veçante per versionin publik dhe duke konfiguruar variablat ne Vercel.] Adresa publike, commit-i i publikuar, pajisja dhe shfletuesi.
[Si kerkova dhe pranova nje vend?: Krijova nje udhetim fiktiv Mitrovice - AAB, ne oren 08:30, me nje vend te lire. Ne telefon u kyça si udhetar dhe dergova kerkesen. Ne laptop u kyça si shofer dhe e pranova kerkesen.

| Kontrolli | Para pranimit | Pas pranimit | Pas rifreskimit |
| --- | --- | --- | --- |
| Statusi i kerkeses | Ne pritje | E pranuar | E pranuar |
| Vendet e lira | 1 | 0 | 0 |
| Njoftimi | Pa njoftim te ri | Njoftimi erdhi ne telefon | Nuk u ritestua |

Çfare treguan te dyja pamjet pas rifreskimit?: Ne telefon dhe laptop statusi mbeti E pranuar dhe vendet e lira mbeten 0. Gjendja ishte e njejte ne te dyja pajisjet.] Si kërkova dhe pranova një vend? Çfarë treguan të dyja pamjet pas rifreskimit?

## Prova 3 — Udhëzimet në README
[Rruga e README: README.md ne folderin kryesor te projektit.

Rruga e aplikacionit: aplikacioni/

Hyrja ne folder: cd aplikacioni

Instalimi: npm ci

Nisja: npm run dev

Testimi: npm test

Ndertimi: npm run build

Nisja e versionit production: npm run start

Variablat e nevojshme:

- DATABASE_URL
- GITHUB_ID
- GITHUB_SECRET
- NEXTAUTH_SECRET
- NEXTAUTH_URL

Siguria e variablave: Vlerat private ruhen ne konfigurimin lokal dhe ne Vercel, jo ne GitHub.] Rruga e projektit, instalimi, nisja dhe mënyra e provës. Vetëm emrat e variablave pa vlerat private.

## Kufizimet dhe hapi i ardhshëm
[Testet automatike kontrollojne logjiken e izoluar te pranimit. Funksionin real te databazes e testova veçmas ne degen java-14-test. Nuk i testova automatikisht te tri rastet permes API-se reale. Pranimin e vlefshem e testova edhe ne aplikacionin publik me dy pajisje. Ne te ardhmen do te shtoj teste automatike qe komunikojne direkt me API-ne dhe databazen e testimit.] Çfarë nuk kam verifikuar? Si do ta provoj?

## Përdorimi i AI
[Kam perdorur AI per udhezime ne organizimin e testeve, konfigurimin e GitHub Actions dhe zgjidhjen e problemit me GitHub OAuth
Ekzekutova testet, kontrollova rezultatet ne databaze, publikova aplikacionin dhe testova dergimin, pranimin e kerkeses dhe rifreskimin ne telefon dhe laptop.] Çfarë ndihme mora dhe çfarë verifikova vetë? Nëse nuk e përdora, e shënoj.
