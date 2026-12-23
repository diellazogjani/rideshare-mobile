# RideShare · Java 13

## Pika e nisjes

- Faqja dhe skenari fiktiv: http://localhost:3000/ – lista e udhetimeve per AAB.
- Pajisja ose emulimi, gjerësia, shfletuesi dhe versioni: Laptop me Windows, Google Chrome dhe Lighthouse me emulim Mobile. Gjeresia dhe versioni i sakte nuk jane shenuar.
- Mënyra e nisjes, profili i rrjetit dhe gjendja e cache-it: Aplikacioni eshte nisur ne production me npm run build dhe npm run start. Matjet jane bere me Lighthouse, Navigation, Mobile dhe Performance. Vlerat e sakta te rrjetit dhe cache-it nuk jane dokumentuar.
- Problemi që pashë dhe çfarë parashikova:  Te dhenat e udhetimeve dhe preferimeve lexoheshin njera pas tjetres. Parashikova qe leximi paralel mund ta zvogeloje kohen e ngarkimit.

## Matjet

Përdor të njëjtën metrikë me të njëjtën njësi dhe kushtet e mësipërme.

| Versioni | Commit | Metrika / njesia | Matja 1 | Matja 2 | Matja 3 | Mediana |
| --- | --- | --- | --- | --- | --- | --- |
| Para | 1ae2a5e | LCP / s | 1.2 | 0.8 | 0.7 | 0.8 |
| Pas | 168a141 | LCP / s | 0.8 | 1.4 | 0.8 | 0.8 |

## Ndryshimi

- Çfarë ndryshova dhe në cilin skedar: Ne aplikacioni/src/app/page.tsx perdora Promise.all() qe udhetimet dhe preferimet te lexohen paralelisht.
- Çfarë tregojnë matjet dhe çfarë mund të ketë ndikuar në to:  Mediana para dhe pas ndryshimit ishte 0.8 sekonda. Nuk u verejt permiresim i matshem. Ndryshimet mes matjeve mund te lidhen me kohen e pergjigjes se databazes, rrjetin dhe ngarkesen e sistemit.
- Lidhja e provës ose e pamjes pa të dhëna personale: Raporti para ndryshimit , Raporti pas ndryshimit Raporti para ndryshimit eshte ruajtur nga nje matje shtese pas rikthimit te perkohshem te kodit fillestar. Tri matjet origjinale jane paraqitur ne tabele.

## Rasti 1 · Lista mbërrin më shpejt

- Filtri që provova dhe detajet që u hapën: Lista e udhetimeve u hap dhe u kontrolluan detajet e udhetimit Gjilan – AAB. Filtrimi nuk eshte testuar, pasi versioni aktual nuk ka filter te dedikuar. Matjet nuk treguan zvogelim te medianes se LCP-se.

## Rasti 2 · Pamja mbetet e qëndrueshme

- Pamja në telefon dhe çfarë ndodhi me butonin gjatë ngarkimit: Matjet jane realizuar me emulimin Mobile ne Lighthouse. Qendrueshmeria e pamjes dhe sjellja e butonit gjate ngarkimit nuk jane testuar vecmas. Dizajni i aplikacionit nuk eshte ndryshuar.

## Rasti 3 · Optimizimi ruan saktësinë

- Kërkesa fiktive dhe numri i vendeve para/pas pranimit:  Krijova udhetimin Gjilan – AAB me nje vend te lire. Udhetari dergoi kerkesen dhe shoferi e pranoi. Numri i vendeve ndryshoi nga 1 ne 0 dhe statusi u be e_pranuar. Udhetari mori dhe lexoi njoftimin e pranimit.
- Çfarë ndodhi kur riprovova veprimin dhe kur hapa një llogari tjetër: Gjate pranimit te perseritur, serveri ktheu HTTP 200 me rezultatin veq_pranuar dhe numri i vendeve mbeti 0. Nuk u krijua njoftim i dyfishte. Kur provova qasjen pa sesion ne Chrome Incognito, serveri ktheu HTTP 401 Unauthorized dhe nuk shfaqi te dhena private.
- Çfarë dështoi ose mbeti pa provuar: Nuk pati deshtime ne funksionet e testuara. Testimi me nje llogari te trete te autentikuar nuk u realizua dhe rifreskimi i te dy pamjeve nuk u dokumentua vecmas.

## Dorëzimi

- Lidhja e Issue-t, pasi ta hapësh:  https://github.com/arbenl/arbenl-mobile-assignments-2026-2027/issues/1392
- Çfarë korrigjova, nëse kërkoi korrigjim kontrolli: Nuk u kerkua asnje korrigjim. Kontrolli automatik kaloi 2/2 kontrolle teknike. Versioni i kontrolluar: 4e09a81d989502a034b5bdb1ae1397f91f63e021.
