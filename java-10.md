# RideShare — Java 10

## Çfarë ndërtova

\[Ne Java 10 shtova funksionin e dergimit dhe pranimit te kerkesave per udhetim. Udhetari mund te dergoje kerkese per nje vend, ndersa shoferi mund ta shikoje dhe ta pranoje kerkesen.
Sinkronizimi behet automatikisht cdo 5 sekonda, pa pasur nevoje te behet Refresh i faqes. Nje ndryshim nga Java 9 eshte se tani nuk ruhen vetem preferencat e udhetarit, por edhe kerkesat dhe statusi i tyre ne databaze. Kur shoferi e pranon kerkesen, statusi ndryshon dhe numri i vendeve te lira zvogelohet.] Përshkruaj sinkronizimin në projektin tënd dhe një ndryshim ndaj javës 9.

Plotëso fushat e modelit me vëzhgimet e tua para dorëzimit. Pjesa e përgjigjes së GitHub-it përditësohet pas dorëzimit të parë.

## Përgatitja e provës

\[Per testim perdora udhetimin me ID 2, Fushe Kosove – AAB, me 1 vend te lire ne fillim.
Perdora dy llogari te ndryshme GitHub:
Shoferi: llogaria ime kryesore, me rolin shofer.
Udhetari: nje llogari tjeter GitHub, me rolin udhetar.
Sesioni i shoferit ishte ne dritaren normale te Chrome, ndersa udhetari ishte ne dritaren Incognito. Keshtu munda t'i testoj te dy rolet njekohesisht.] ID-ja e udhëtimit fiktiv, vendet fillestare, dy rolet dhe si i ndave sesionet. Mos publiko të dhëna reale ose kredenciale.

## Provat që bëra

### Prova 1: Rasti 1 · Kërkesa mbërrin te shoferi

* Hapat: \[ U kyca si udhetar ne dritaren Incognito, hapa udhetimin me ID 2 dhe klikova butonin "Kerko vend".]
* Çfarë prisja: \[Kerkesa te ruhej ne databaze dhe te shfaqej te shoferi pa rifreskim te faqes.]
* Çfarë pa realisht shoferi dhe udhëtari, pa Refresh: \[Udhetari mori mesazhin "Kerkesa u dergua me sukses". Te shoferi, pas disa sekondash, u shfaq kerkesa me statusin "Ne pritje", pa bere Refresh.]
* Ku e verifikova ruajtjen: \[Kerkesa u shfaq ne ekranin e shoferit permes leximit nga API-ja dhe databaza Neon. U pa edhe ID-ja e udhetarit ne listen e kerkesave.]

### Prova 2: Rasti 2 · Pranimi përditëson të dy ekranet

* Hapat dhe vendet para/pas: \[Ne fillim udhetimi kishte 1 vend te lire. Shoferi klikoi "Prano kerkesen". Pas pranimit, statusi ndryshoi ne "E pranuar" dhe vendet e lira u bene 0.]
* Përsëritja e pranimit dhe prova me 0 vende: \[Pas pranimit, butoni "Prano kerkesen" nuk u shfaq me. Pas pritjes 5–10 sekonda, numri i vendeve vazhdoi te ishte 0. Nuk bera nje kerkese te dyte te vecante per te provuar refuzimin e pranimit ne rastin me 0 vende.]
* Çfarë pashë realisht te të dy përdoruesit: \[Shoferi pa statusin "E pranuar" dhe 0 vende. Udhetari, pasi u rilidh me internetin, pa gjithashtu statusin "E pranuar" dhe 0 vende.]

### Prova 3: Rasti 3 · Ndërprerja dhe rilidhja

* ID-ja e udhëtimit të ri të provës, cila dritare ishte offline dhe si e provova: \[Per kete prove perdora perseri udhetimin me ID 2, jo nje udhetim te ri. Dritaren Incognito te udhetarit e kalova ne Offline permes DevTools → Network → Offline.]
* Pamja e fundit gjatë ndërprerjes: \[Te udhetari mbeten te dhenat e fundit: 0 vende dhe statusi "E pranuar". U shfaq paralajmerimi "Po rilidhemi...".]
* Çfarë ndryshoi pas rilidhjes: \[E kalova lidhjen ne No throttling. Pa bere Refresh, paralajmerimi u zhduk dhe sistemi e lexoi perseri gjendjen. Statusi mbeti "E pranuar" dhe vendet mbeten 0.]

## Ku gjendet puna

\[Skedaret kryesore te Java 10 jane:

src/lib/kerkesat.ts – logjika per dergimin e kerkeses.
src/app/api/kerkesat/route.ts – API per krijimin e kerkeses.
src/app/api/kerkesat/\[id]/prano/route.ts – API per pranimin e kerkeses.
src/app/api/udhetimet/\[id]/gjendja/route.ts – API per leximin e gjendjes sipas rolit.
src/components/GjendjaUdhetimit.tsx – shfaqja e gjendjes dhe sinkronizimi automatik.
src/app/udhetimi/\[id]/page.tsx – faqja e detajeve te udhetimit.
src/app/panel/page.tsx – paneli i shoferit.
schema-java09.sql dhe schema.sql – skedaret e skemave ekzistuese.
Neon – tabela kerkesat dhe funksioni prano\_kerkesen.

Leximi i gjendjes behet permes API-se /api/udhetimet/\[id]/gjendja, cdo 5 sekonda. Pranimi behet permes API-se /api/kerkesat/\[id]/prano. Ne databaze, funksioni prano\_kerkesen e ndryshon statusin dhe e zvogelon numrin e vendeve ne te njejtin transaksion.

Linku i demonstrimit: Nuk kam publikuar ende demonstrim online. Projekti testohet lokalisht.] Skedarët kryesorë, rruga e leximit të gjendjes, veprimi i pranimit dhe migrimi/skema. Linku i demonstrimit nëse është publikuar.

## Prova me kolegun

\[Per testimin perdora nje llogari te dyte GitHub me rolin udhetar. Para veprimit prita qe kerkesa te shfaqej te shoferi brenda disa sekondave, pa Refresh. Kjo ndodhi dhe kerkesa u shfaq me statusin "Ne pritje".

Nuk kam bere ende nje prove te ndare me kolegun per nje hyrje tjeter ose per nje kerkese te dyte ne rastin me 0 vende.] Një hyrje tjetër që zgjodhi kolegu, parashikimi im para veprimit, vëzhgimi dhe funksioni që e shpjegon.

## Çfarë mbetet për përmirësim

\[Nje prove qe mbetet per t'u realizuar eshte testimi i nje kerkese te perseritur direkt ne API, per te vertetuar qe vendet nuk zvogelohen dy here edhe nese dergohet perseri kerkesa per pranim. Gjithashtu, prova offline u realizua me te njejtin udhetim dhe jo me nje udhetim te ri.] Një kufizim real ose rast që nuk punoi dhe hapi i ardhshëm.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

\[Perdora AI per ndihme ne kontrollimin e kodit, rregullimin e nje gabimi ne funksionin SQL te pranimit dhe kuptimin e gabimeve gjate testimit. Ndryshimet i vendosa ne projekt dhe i testova vete me dy llogari GitHub, duke kontrolluar rezultatet ne faqe, terminal dhe databaze. Ne fund, ekzekutova edhe npm.cmd run build, i cili perfundoi me sukses.] Çfarë ndihme more dhe si e provove vetë, ose shkruaj: Nuk përdora AI.

## Pas dorëzimit të parë — përditëso më vonë

Ky seksion mund të mbetet kështu në dorëzimin e parë. Pasi të marrësh përgjigjen, shto linkun e Issue-t, commit-in e kontrolluar dhe çfarë kaloi ose duhet korrigjuar. 2/2 teknikisht nuk provon funksionimin e aplikacionit.

Issue i dorezimit: https://github.com/arbenl/arbenl-mobile-assignments-2026-2027/issues/1165

Commit i kontrolluar: 6b1917e2907b5194b1e54131a4cc23a0238fdb18

Kontrolli automatik: 2/2 kontrolle teknike kaluan.

Raporti java-10.md u gjet dhe nuk ishte bosh.

Projekti Next.js u gjet me package.json dhe komandat dev dhe build.

Funksionimi i aplikacionit dhe provat mbeten per verifikim ne klase.

