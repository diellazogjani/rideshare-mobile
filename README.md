# rideshare-mobile

RideShare eshte nje aplikacion per organizimin e udhetimeve
te perbashketa te studenteve drejt AAB-se.

## Teknologjite

- Next.js
- React
- TypeScript
- PostgreSQL (Neon)
- NextAuth dhe GitHub OAuth
- Vercel
- Node.js Test Runner

## Instalimi

Nga folderi kryesor i projektit:

```bash
cd aplikacioni
npm ci
```

## Konfigurimi

Ne folderin aplikacioni krijo skedarin .env.local
dhe konfiguro variablat:

- DATABASE_URL
- GITHUB_ID
- GITHUB_SECRET
- NEXTAUTH_SECRET
- NEXTAUTH_URL

Vlerat private nuk publikohen ne GitHub.

Databaza duhet te kete skemen dhe migrimet e projektit.

## Nisja lokale

```bash
npm run dev
```

Aplikacioni hapet ne http://localhost:3000.

## Testimi

```bash
npm test
```

Testet automatike kontrollojne tri raste me te dhena
te simuluara:

1. Pranimin e vlefshem te kerkeses.
2. Pranimin kur nuk ka vende te lira.
3. Pranimin nga nje shofer pa leje.

Funksioni real prano_kerkesen eshte testuar vecmas
ne PostgreSQL, ne branch-in java-14-test,
me te dhena fiktive.

## Build dhe nisja ne production

```bash
npm run build
npm run start
```

## Publikimi

Aplikacioni publikohet ne Vercel.
Root Directory: aplikacioni.

Variablat private konfigurohen ne Vercel.