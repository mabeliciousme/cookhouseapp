# cookhouseapp

# Cookhouse Connect

A mobile-first cookhouse prototype built with React, Vite and Tailwind CSS.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 on the machine running Vite. To serve the production build, run `npm run build` followed by `npm run preview` and open the URL printed by Vite.

## Try the prototype

- Select Bedok Camp, Kranji Camp or Pasir Ris Camp and browse breakfast, lunch and dinner.
- Vote for a dish. Selecting the same vote again removes it. Votes are scoped to the camp, meal service and dish.
- Submit a rating from one to five stars with an optional comment.
- Open Dashboard to see synthetic totals, a seven-day rating trend and recent feedback for the selected camp.

The menus, counts and sample feedback are synthetic. Nutrition figures are illustrative. The selected camp, votes and feedback are saved in this browser's localStorage. The app has no backend, login, external database or SAF integration.

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. The workflow builds and deploys the app on pushes to `main` and can also be run manually from the Actions tab. The relative asset paths support both project sites under a repository subpath and sites served from the domain root.
