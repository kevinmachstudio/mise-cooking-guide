# Bites & Detours

The `bites-and-detours` branch contains the source for [Bites & Detours](https://bitesanddetours.netlify.app/). This branch has its own history and build directory. The `main` branch contains Mise.

## Update the lists

Edit `recommended` and `wantToTry` in `lib/places.ts`. For a new city, add its center to `lib/nearby-city.ts` if it is missing from `lib/cities.ts`. Everything in these lists is public.

## Run locally

Use Node 24 and run `npm ci`, then `npm run dev`. Run `npm run check` and `npm run build` to test the production export. The build script creates a versioned offline cache in `out/`.

## Publish

Push to [`bites-and-detours`](https://github.com/kevinmachstudio/mise-cooking-guide/tree/bites-and-detours). Netlify uses the GitHub App to build this branch and publish `out/` at [bitesanddetours.netlify.app](https://bitesanddetours.netlify.app/). Verify the commit in [Netlify deploys](https://app.netlify.com/projects/bitesanddetours/deploys). A routine release needs only a Git push.

To work on both sites at once, run `git worktree add ../bites-and-detours bites-and-detours` in a clone with Mise checked out on `main`. Keep the two branches independent.
