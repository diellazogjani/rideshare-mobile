# RideShare — Java 12 · Validimi dhe siguria mobile

## Çfarë ndërtova
[Vazhdova me projektin RideShare dhe kontrollova sigurine e pranimit te kerkesave ne server. Perdora funksionin ekzistues te pranimit dhe kontrollova kufizimin qe nuk lejon vende negative ne databaze.
Fshehja e butonit nuk mjafton, sepse perdoruesi mund ta therrase direkt API-ne. Prandaj kontrolli i sesionit, rolit, pronarit dhe vendeve behet ne server.] Çfarë ndryshove te pranimi ekzistues në server? Pse fshehja e butonit nuk mjafton?

## Përgatitja
[Krijova dy udhetime fiktive
Udhetimi 4: Ferizaj – AAB, me 2 vende.
Udhetimi 5: Vushtrri – AAB, me 1 vend.

Perdora dy sesione te ndara, nje per shoferin pronar dhe nje per udhetarin. Udhetarin e dyte e krijova si profil fiktiv ne Neon.] ID fiktive, vendet fillestare, shoferi pronar, dy udhëtarët dhe sesionet e ndara. Mos publiko kredenciale, cookies, token-e ose të dhëna reale.

## Provat që bëra
### Rasti 1 · Pranimi i vlefshëm
- ID e udhëtimit dhe kërkesës, vendet para/pas: [4, 80ea5c89-6665-48a7-9e5e-4b87b66bb746 , Vendet para pranimit: 2 , Vendet pas pranimit: 1.]
- Veprimi, përgjigjja reale dhe gjendja e ruajtur: [Shoferi pranoi kerkesen dhe statusi ndryshoi nga ne_pritje ne e_pranuar.]
- Çfarë pa udhëtari pas rileximit: [Gjendja u verifikua ne Neon. Pamja e udhetarit pas rileximit nuk u dokumentua vecmas.]
- Përsëritja me të njëjtën ID dhe numri i vendeve: [Perserita pranimin e se njejtes ID nga Console. Serveri ktheu kodin 200 dhe rezultatin veq_pranuar. Numri i vendeve mbeti 1.]

### Rasti 2 · Serveri refuzon veprimin e palejuar
- Si e thirre veprimin nga sesioni i udhëtarit në projektin tënd: [Nga sesioni i udhetarit thirra API-ne e pranimit me fetch ne Console. Dergoja edhe rolin shofer dhe numrin 100 si vende.]
- Kodi/mesazhi real, statusi dhe vendet e pandryshuara: [Serveri ktheu kodin 403 me mesazhin ndaluar. Pa sesion, serveri ktheu kodin 401 me mesazhin hyr.]
- Prova pa sesion dhe me ID të pavlefshme; çfarë ndryshove: [Me ID te pavlefshme, serveri ktheu kodin 400 me mesazhin fushe.Pas provave kontrollova databazen. Statusi mbeti ne_pritje dhe numri i vendeve mbeti 2.]

### Rasti 3 · Vendi i fundit, vetëm një fitues
- Udhëtim i ri me 1 vend dhe dy ID kërkesash në pritje: [Per udhetimin me ID 5 krijova dy kerkesa ne pritje per nje vend te lire.
ID-te e kerkesave:
b348fce9-766e-4344-8103-c5c38c75472
8196ed89-d5e5-42e1-9518-04fbc930cc80]
- Si nise dy thirrje pa pritur përfundimin e së parës dhe ku verifikove mbivendosjen: [Nga sesioni i shoferit perdora Promise.all per te nisur dy thirrje POST pa pritur perfundimin e njera-tjetres. Ne Network kontrollova thirrjet dhe kohezgjatjen e tyre. Mbivendosjen e sakte ne Waterfall nuk e dokumentova.]
- Dy përgjigjet reale, kërkesat e pranuara dhe vendet e ruajtura: [   Rezultati i proves se pare:

Kerkesa e pare: 200, pranuar.
Kerkesa e dyte: 409, pa_vende.
Vendet perfundimtare: 0.
Nje kerkese e pranuar dhe nje ne pritje.
Rivendosa te dhenat fiktive dhe perserita proven me renditje te kundert.

Rezultati i proves se dyte:
Kerkesa e dyte u pranua.
Kerkesa e pare mbeti ne pritje.
Serveri ktheu perseri kodet 200 dhe 409.
Vendet perfundimtare mbeten 0.

Ne panelin e shoferit u shfaqen 0 vende dhe vetem nje kerkese e pranuar. Butoni i pranimit per kerkesen tjeter ishte i caktivizuar.]
- Çfarë panë të dy udhëtarët pas rileximit; prova me rend të kundërt: [Pamja e te dy udhetareve pas rileximit nuk u verifikua plotesisht, sepse udhetari i dyte ishte profil fiktiv.]

## Ku gjendet puna
[aplikacioni/src/app/api/kerkesat/[id]/prano/route.ts – kontrolli i sesionit, rolit dhe validimi i ID-se.
aplikacioni/src/lib/lejet.ts – leximi i profilit nga sesioni.
aplikacioni/schema-java11.sql – funksioni prano_kerkesen dhe kontrolli i pronarit.
aplikacioni/schema-java12.sql – kufizimi kunder vendeve negative.
aplikacioni/src/components/GjendjaUdhetimit.tsx – paraqitja e gjendjes dhe pranimi i kerkesave.
aplikacioni/src/app/api/udhetimet/[id]/gjendja/route.ts – leximi i gjendjes aktuale.
Funksioni prano_kerkesen perdor FOR UPDATE per te bllokuar rreshtat gjate pranimit. Ai kontrollon pronarin, statusin e kerkeses dhe vendet e lira.
Statusi i kerkeses dhe zvogelimi i vendeve ruhen brenda nje transaksioni. Nese nuk ka vende te lira, kerkesa nuk pranohet.

Ne Neon verifikova kufizimin CHECK (vende >= 0).

Testet i realizova me Console, Network dhe Neon. Kontrolli me TypeScript dhe komanda npm run build perfunduan pa gabime.

Repository: https://github.com/diellazogjani/rideshare-mobile] Rrugët e skedarëve të serverit, leximi i sesionit, kontrolli i pronarit, skema/migrimi dhe testi. Përshkruaj si lidhen statusi dhe vendet në një operacion të mbrojtur. Vendos linkun e aplikacionit nëse e ke publikuar.

## Prova me kolegun
[Perserita proven me renditje te kundert. Parashikimi ishte qe vetem nje kerkese do te pranohej dhe numri i vendeve do te behej 0.

Rezultati ishte sipas parashikimit. Funksioni qe e mbron kete veprim eshte prano_kerkesen.] ID/rendi i ri i zgjedhur nga kolegu, parashikimi yt, rezultati dhe funksioni që e shpjegon.

## Kufizimi dhe përmirësimi
[Nuk kisha nje llogari te trete GitHub, prandaj udhetarin e dyte e krijova si profil fiktiv ne Neon.
Nuk e provova pamjen e udhetarit te dyte me sesion real, deshtimin e qellimshem te databazes ose pranimin nga nje shofer tjeter qe nuk eshte pronar. Gjithashtu, nuk dokumentova mbivendosjen e sakte te thirrjeve ne Waterfall.
Provat e realizuara treguan se serveri refuzon veprimet e palejuara dhe nuk lejon qe i njejti vend te konsumohet dy here.] Çfarë nuk punoi ose nuk u provua ende? Raportoje ndershmërisht. Pamja e demonstrimit nuk është provë e serverit tënd.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
[Perdora AI per sugjerime gjate testimit, komandat SQL dhe shpjegimin e rezultateve. Provat i ekzekutova dhe i kontrollova ne projektin tim.] Çfarë ndihme more dhe si e verifikove vetë, ose: Nuk përdora AI.

## Pas dorëzimit të parë
Ky seksion mund të mbetet kështu fillimisht. Më pas shto linkun e Issue-t, commit-in e kontrolluar dhe çfarë përmirësove. Përgjigjja 2/2 kontrollon strukturën e raportit dhe package.json; nuk teston automatikisht sigurinë, databazën apo garën mes shkrimeve dhe nuk është notë.

Pas dorezimit, kontrolli automatik kaloi me sukses 2/2 kontrolle teknike.
Raporti java-12.md u gjet dhe nuk ishte bosh.
Projekti Next.js permban package.json me komandat dev dhe build.
Commit-i i kontrolluar: a78f5ff03731abf5d431b561340dcfca07ae6219.
Linku i Issue-t: https://github.com/arbenl/arbenl-mobile-assignments-2026-2027/issues/1350
Nuk u raportua ndonje gabim teknik qe kerkon korrigjim.