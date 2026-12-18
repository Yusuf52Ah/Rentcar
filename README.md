# RentCar House

## Production

Pushes to `main` deploy the static site on Vercel. The compiled Tailwind CSS is committed at `assets/tailwind.css`, so Vercel does not need a build step.

## Local preview and API

Regenerate the CSS after changing Tailwind classes with `npm install` and `npm run build:css`. VS Code Live Server can preview the HTML, but it does not run Vercel's `/api/*` functions, so booking requests return `405 Method Not Allowed` there.

To test the full app locally, link this repository with the Vercel CLI, pull the project's environment variables, then run `npx vercel dev`. Otherwise, use the production URL for booking tests: `https://rentcarhouse.vercel.app`.

Keep `.env.local` and all Supabase secret keys out of Git.
