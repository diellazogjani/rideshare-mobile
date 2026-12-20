# PRD - RideShare

**Kursi:** Programimi per Pajisje Mobile (2026/2027)  
**Kolegji:** AAB  
**Emri i projektit:** RideShare  
**Studentja:** Diella Zogjani  
**ID e studentit:** RE-57463/24
**Data dhe versioni:** Java 01 - Versioni 1.0

---

## 1. Perdoruesi dhe Problemi Real

- **Kush e perjeton problemin?** Studentet e Kolegjit AAB qe udhetojne nga qytete te ndryshme per ne kolegj.
- **Kur ndodh?** Para fillimit dhe pas perfundimit te ligjeratave.
- **Si e zgjidhin sot?** Studentet perdorin transportin publik, taksite ose komunikojne me koleget per te organizuar udhetimin.

## 2. Evidenca e Vezhgimit (3 Bisedat me Perdoruesit)

Planifikohen tri biseda me perdoruesit per te kuptuar me mire problemin:

- Biseda 1: Student qe udheton me veture personale, per shpenzimet e transportit dhe mundesine per te marre kolege.
- Biseda 2: Student qe perdor transportin publik, per vonesat dhe veshtiresite ne udhetim.
- Biseda 3: Student qe organizon udhetimet me koleget, per veshtiresite ne komunikim dhe organizim.

Keto biseda mbeten per t'u realizuar.

## 3. Hipoteza e Vleres

Nese studentet kane nje aplikacion ku mund te gjejne udhetime, te shikojne orarin dhe te kerkojne vende te lira, atehere organizimi i transportit do te jete me i lehte dhe studentet mund te kursejne kohe.

## 4. Rrjedha Kryesore e Perdoruesit

1. Studenti kyçet ne aplikacion.
2. Udhetari shikon listen e udhetimeve, orarin, vendtakimin dhe vendet e lira.
3. Udhetari zgjedh udhetimin dhe klikon "Kerko vend".
4. Shoferi e pranon kerkesen.
5. Udhetari shikon statusin e kerkeses dhe numri i vendeve te lira perditesohet.

## 5. Kufijte e MVP-se

**Brenda MVP-se:**

1. Kyçja e perdoruesve dhe ndarja e roleve ne shofer dhe udhetar.
2. Shfaqja dhe menaxhimi i udhetimeve, orarit, vendtakimit dhe vendeve te lira.
3. Dergimi dhe pranimi i kerkesave per udhetim.

**Jashte MVP-se:**

- Pagesat online.
- Navigimi GPS dhe hartat ne kohe reale.
- Chat-i brenda aplikacionit.

## 6. Kriteret e Pranimit

- [ ] AC-1: Perdoruesi mund te kyçet ne aplikacion permes GitHub.
- [ ] AC-2: Udhetari mund te shikoje udhetimet dhe te dergoje nje kerkese.
- [ ] AC-3: Kur shoferi pranon kerkesen, numri i vendeve te lira zvogelohet per nje.
- [ ] AC-4: Kur humbet lidhja me internetin, aplikacioni ruan gjendjen e fundit dhe perditesohet pas rikthimit te lidhjes.

## 7. Modeli Minimal i te Dhenave

Databaza: PostgreSQL (Neon).

| Tabela | Pershkrimi |
|---|---|
| profilet | Te dhenat e perdoruesve dhe rolet e tyre |
| udhetimet | Nisja, destinacioni, orari, vendtakimi dhe vendet e lira |
| kerkesat | Kerkesat e udhetareve dhe statuset e tyre |

## 8. Rreziku Kryesor qe Duhet Testuar

**Rreziku:** Studentet mund te mos kene besim te udhetojne me persona qe nuk i njohin.

**Testi ne Javen 2:** Te diskutohet me studentet nese identifikimi i perdoruesve dhe shfaqja e informatave te udhetimit u krijon besim per perdorimin e aplikacionit.