# Bites & Detours

The `bites-and-detours` branch contains the source for [Bites & Detours](https://bitesanddetours.netlify.app/). This branch has its own history and build directory. The `main` branch contains Mise.

## Update the lists

Edit `recommended` and `wantToTry` in `lib/places.ts`. For a new city, add its center to `lib/nearby-city.ts` if it is missing from `lib/cities.ts`. Everything in these lists is public.

## Run locally

Use Node 24 and run `npm ci`, then `npm run dev`. Run `npm run check` and `npm run build` to test the production export. The build script creates a versioned offline cache in `out/`.
