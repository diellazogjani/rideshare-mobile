# RideShare — Java 11: Njoftimet dhe angazhimi

Plotëso fushat e modelit me vëzhgimet e tua. Përdor vetëm të dhëna fiktive në raport.

## Çfarë shtova ndaj javës 10
[Kete jave shtova njoftimet personale per udhetarin kur shoferi e pranon kerkesen. Shtova zilen e njoftimeve, numrin e njoftimeve te palexuara, historine dhe mesazhin e perkohshem per njoftimin e ri.
Nga java 10 riperdora polling-un cdo 5 sekonda, autentikimin, rolet e perdoruesve, kerkesat dhe perditesimin e vendeve te lira.] Ndryshimi i ri dhe pjesa e ripërdorur nga projekti.

## Përgatitja
[Per testim perdora dy sesione te ndara, nje per shoferin dhe nje per udhetarin, me dy llogari GitHub.
Udhetimi: Prishtine – AAB
ID e udhetimit: 1
Vendet e lira fillestare: 2
ID e kerkeses: 0e413e82-4ec0-42bb-867c-560cb0069f45] ID-ja e udhëtimit, ID-ja e kërkesës dhe si i ndave dy sesionet. Mos jep fjalëkalime ose identifikues privatë.

### Prova 1: Rasti 1 · Përgjigjja bëhet njoftim
- Hapat dhe përgjigjja e shoferit: [Udhetari kishte nje kerkese ne pritje. Shoferi e pranoi kerkesen dhe statusi ndryshoi ne e_pranuar. Vendet e lira u zvogeluan nga 2 ne 1.]
- Çfarë prisja te udhëtari: [Prisja qe te shfaqej automatikisht nje njoftim i ri dhe numri 1 te zilja.]
- ID-ja e njoftimit, numri i palexuar dhe çfarë pashë realisht: [ Njoftimi me ID 25577a57-73c1-43af-a7a7-0adad9d29837 u shfaq te udhetari dhe numri i palexuar ishte 1. Te shoferi nuk u shfaq ky njoftim.]
- Cila kërkesë u hap dhe çfarë mbeti pas Refresh: [ U hap kerkesa e udhetimit Prishtine – AAB me ID 0e413e82-4ec0-42bb-867c-560cb0069f45. Njoftimi mbeti i ruajtur ne histori. Refresh nuk u verifikua si test i vecante.]

### Prova 2: Rasti 2 · Hapja dhe shënimi si i lexuar
- ID-ja e njoftimit dhe cila kërkesë u hap realisht: [Njoftimi me ID 25577a57-73c1-43af-a7a7-0adad9d29837 hapi kerkesen e sakte per udhetimin Prishtine – AAB.]
- Numri i palexuar para/pas konfirmimit nga serveri: [Para hapjes numri ishte 1, ndersa pas hapjes u be 0. Ne databaze u regjistrua koha e leximit ne fushen read_at.]
- Çfarë mbeti në histori pas kthimit te lista dhe Refresh: [ Njoftimi mbeti ne histori si i lexuar dhe mund te hapej nga lista e njoftimeve. Refresh nuk u testua vecmas.]
- Nëse provova dështimin e shënimit: çfarë ndodhi dhe si e riprovova: [Nuk e provova kete skenar shtese] Nëse nuk e provove, shkruaj “Nuk e provova këtë skenar shtesë”.

### Prova 3: Rasti 3 · Rilidhja pa njoftime të dyfishta
- ID-ja e kërkesës tjetër, dritarja offline dhe hapat: [Perdora udhetimin Lipjan – AAB me ID 3 dhe kerkesen me ID 4d6ae337-6eb4-4fc8-8c1d-6c33e17524d9. Per perseritjen e proves riktheva te dhenat testuese ne gjendjen fillestare. Udhetarin e vendosa Offline permes DevTools, ndersa shoferi vazhdoi te kishte internet dhe e pranoi kerkesen.]
- Çfarë prisja pas rilidhjes dhe pas dy leximeve të tjera: [Prisja qe njoftimi te shfaqej automatikisht pas rikthimit te internetit, pa Refresh, dhe qe kontrollet e tjera te mos krijonin njoftime ose alarme te dyfishta.]
- Numri i rekordeve, ID-ja e njoftimit dhe alarmet që pashë realisht: [Pas rikthimit te internetit u shfaq automatikisht njoftimi me ID 86b9615d-6281-444f-b61e-a1e5b942a388. Numri i palexuar ishte 1 dhe u shfaq mesazhi i gjelber per disa sekonda. Kontrolli ne databaze tregoi vetem nje rekord per kete kerkese. Dy ciklet e tjera te polling-ut nuk i verifikova vecmas. Gjithashtu provova pranimin e perseritur te kerkeses permes SQL. Rezultati ishte veq_pranuar, numri i vendeve mbeti 1 dhe nuk u krijua njoftim tjeter.]

## Prova me një hyrje tjetër
[Se bashku me nje koleg provuam nje kerkese tjeter me te dhena fiktive.
Parashikimi im ishte qe pas pranimit te kerkeses, udhetarit do t'i shfaqej vetem nje njoftim.
Gjate testimit verejtem se njoftimi u shfaq automatikisht dhe pranimi i perseritur nuk krijoi njoftim shtese.
Kjo logjike kontrollohet ne skedaret schema-java11.sql dhe src/components/Njoftimet.tsx.] Kolegu zgjedh një kërkesë prove tjetër dhe të dhëna fiktive të tjera. Parashikimi im, vëzhgimi dhe skedari që e kontrollon.

## Ku gjendet kodi dhe çfarë mbetet
[Skedaret e shtuar ose te ndryshuar brenda folderit aplikacioni:

schema-java11.sql – tabela e njoftimeve dhe perditesimi i funksionit per pranimin e kerkeses.
src/lib/njoftimet.ts – marrja dhe shenimi i njoftimeve si te lexuara.
src/app/api/njoftimet/route.ts – marrja e njoftimeve personale.
src/app/api/njoftimet/[id]/lexo/route.ts – shenimi i njoftimit si i lexuar.
src/app/njoftimet/[id]/page.tsx – hapja e detajeve te kerkeses.
src/components/Njoftimet.tsx – zilja, historia, numri i palexuar, polling dhe toast.
src/app/layout.tsx – vendosja e komponentit te njoftimeve ne aplikacion.
src/app/udhetimi/[id]/page.tsx – largimi i numrit statik te vendeve te lira.

Rruga per marrjen e njoftimeve eshte GET /api/njoftimet, ndersa per shenimin si te lexuar perdoret POST /api/njoftimet/[id]/lexo.
Identiteti i udhetarit merret nga sesioni ne server. Serveri kontrollon nese njoftimi dhe kerkesa i perkasin atij perdoruesi.
Gjate testimit verejta se numri i vendeve te lira shfaqej dy here. E largova numrin statik dhe e mbajta numrin qe perditesohet automatikisht.
Nje kufizim eshte se njoftimet kontrollohen cdo 5 sekonda dhe funksionojne brenda aplikacionit.
Kontrolli me npx.cmd tsc --noEmit dhe npm.cmd run build perfundoi me sukses, pa gabime.] Skedarët, skema nëse ndryshoi, rruga e leximit, shënimi si i lexuar dhe një kufizim ose gabim real.

## Zgjerime opsionale
Për bazën nuk kërkohet Web Push ose refuzim i kërkesës. Nëse i realizove, shëno çfarë provove; përndryshe ky seksion mund të mbetet kështu.

## Ndihma nga AI (Artificial Intelligence — inteligjencë artificiale)
[Kam perdorur AI per udhezime, implementimin dhe shpjegimin e kodit, si dhe identifikimin e gabimeve.
Testimin e aplikacionit me dy llogari, pranimin e kerkesave, hapjen e njoftimeve, testimin Offline dhe kontrollet ne databaze i kam realizuar vete.] Ndihma që more dhe çfarë provove vetë, ose “Nuk përdora AI”.

## Pas dorëzimit të parë — përditëso më vonë
Ky seksion mund të mbetet kështu në dorëzimin e parë. Pas përgjigjes, shto linkun e Issue-t, commit-in e kontrolluar dhe çfarë duhet korrigjuar. GREEN teknik nuk provon funksionimin. Java 11 është për feedback dhe progres, pa pikë shtesë laboratori.

Pas dorezimit te pare, kontrolli automatik kaloi me sukses 2/2 kontrolle teknike.

Raporti java-11.md u gjet dhe nuk ishte bosh.
Projekti Next.js permban package.json me komandat dev dhe build.
Commit-i i kontrolluar: b80526b352184c572b29aa31d9b0371e9b80e7a6.
Linku i Issue-t: https://github.com/arbenl/arbenl-mobile-assignments-2026-2027/issues/1349
Nuk u raportua ndonje gabim teknik qe kerkon korrigjim.