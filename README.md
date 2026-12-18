# RentCar House

## Production

Pushes to `main` deploy the site on Vercel. Vercel runs `npm run build` to compile the Tailwind CSS used by `index.html`.

## Local preview and API

Build the CSS with `npm install` and `npm run build`. VS Code Live Server can preview the HTML, but it does not run Vercel's `/api/*` functions, so booking requests return `405 Method Not Allowed` there.

To test the full app locally, link this repository with the Vercel CLI, pull the project's environment variables, then run `npx vercel dev`. Otherwise, use the production URL for booking tests: `https://rentcarhouse.vercel.app`.

Keep `.env.local` and all Supabase secret keys out of Git.
