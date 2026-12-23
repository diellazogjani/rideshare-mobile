# RideShare — Java 15

## Çfarë ndërtova
[Ndryshimi i kesaj jave: Pergatita demonstrimin final te RideShare, ku tregoj problemin, perdoruesit, funksionimin e aplikacionit dhe trajtimin e rasteve te veshtira. Kontrollova kodin dhe rezultatet nga Java 14 dhe pergatita raportin per prezantim.] Përshkruaj ndryshimin e kësaj jave me fjalët e tua.

## Provat që bëra
### Prova 1: Demoja ka një fillim, veprim dhe rezultat të qartë.
[Hapat: Aplikacioni zgjidh problemin e transportit te studenteve drejt AAB-se. Udhetari hyn me GitHub, zgjedh udhetimin dhe dergon kerkese. Shoferi e sheh kerkesen dhe e pranon.
Rezultati i pritur: Statusi ndryshon nga Ne pritje ne E pranuar, vendet e lira zvogelohen nga 1 ne 0 dhe udhetari merr njoftim.
Çfare ndodhi realisht: Ne Javen 14 e testova kete rrjedhe ne iPhone 15 Pro Max me Safari dhe ne laptop me Chrome. Kerkesa u pranua, njoftimi erdhi dhe pas rifreskimit te dyja pajisjet shfaqen E pranuar dhe 0 vende. Demonstrimi i ri per Javen 15 ende nuk eshte kryer.] Hapat, rezultati i pritur dhe çfarë ndodhi.

### Prova 2: Mund të shpjegoj kontributin tim pa lexuar kodin e AI-së.
[Hapat: Pergatita shpjegimin e roleve, dergimit dhe pranimit te kerkesave, kontrollit te vendeve dhe sigurise.
Rezultati i pritur: Te shpjegoj funksionimin e RideShare me fjale te thjeshta, pa lexuar kodin.
Çfare ndodhi realisht: E pergatita shpjegimin, por ende nuk e kam provuar prezantimin me nje koleg.
Rasti i veshtire: Kur dy kerkesa presin dhe mbetet vetem nje vend, shoferi mund ta pranoje vetem njeren. Ne testin e databazes te Javes 14, kerkesa e pare u pranua, ndersa e dyta mbeti ne pritje sepse nuk kishte vende te lira.
Vendimi teknik: Kontrollimi i pronarit te udhetimit dhe zvogelimi i vendeve kryhen ne server dhe databaze, per te mos lejuar pranime pa autorizim ose vende negative.] Hapat, rezultati i pritur dhe çfarë ndodhi.

### Prova 3: Raporti përmban linkun e demos dhe kufizimet e njohura.
[Hapat: Kontrollova adresen publike, repository-n dhe kufizimet e projektit.

Rezultati i pritur: Linku i demos funksionon dhe raporti shpjegon edhe funksionet qe nuk jane verifikuar plotesisht.

Çfare ndodhi realisht: Versioni publik u testua ne Javen 14 dhe GitHub Actions kaloi edhe per commit-in 460ed17. Demonstrimi i Javes 15 me koleg mbetet per t'u verifikuar.] Hapat, rezultati i pritur dhe çfarë ndodhi.

## Ku gjendet puna
[Repository: https://github.com/diellazogjani/rideshare-mobile

Demo publike: https://rideshare-mobile-s6jw.vercel.app

Raporti: java-15.md

README: README.md

Faqja e udhetimeve: aplikacioni/src/app/page.tsx

Paneli i shoferit: aplikacioni/src/app/panel/page.tsx

Gjendja e udhetimit: aplikacioni/src/components/GjendjaUdhetimit.tsx

API e pranimit: aplikacioni/src/app/api/kerkesat/[id]/prano/route.ts

Testet: aplikacioni/tests/pranim.test.mjs] Shëno skedarët kryesorë dhe linkun e demonstrimit nëse është publikuar.

## Çfarë mbetet për përmirësim
[Kufizimi: Testet automatike te Javes 14 perdorin logjike te izoluar. Nuk i mbulojne te gjitha rastet permes API-se reale. Gjithashtu, gjendja perditesohet me kontroll periodik cdo 5 sekonda dhe jo me komunikim ne kohe reale.
Hapi i ardhshem: Te shtoj teste automatike te integrimit me API-ne dhe databazen e testimit dhe te permiresoj perditesimin e gjendjes.
] Një kufizim ose gabim që vure re dhe hapi i ardhshëm.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
[ Kam perdorur AI per sqarime teknike dhe udhezime gjate punes.
Verifikimi personal: Kam testuar funksionimin e aplikacionit, kontrolluar rezultatet dhe verifikuar komunikimin mes shoferit dhe udhetarit ne dy pajisje.] Çfarë ndihme more dhe çfarë verifikove vetë, ose: Nuk përdora AI.
