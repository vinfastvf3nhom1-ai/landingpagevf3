# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Email form setup

Consultation, maintenance, and newsletter submissions are sent through Gmail SMTP. Copy `.env.example` to `.env` for local development; set `MAIL_USER`, `MAIL_PASS`, and `MAIL_TO`. Keep `MAIL_PASS` on the server only; never add it to a `VITE_` variable. Run locally with `npm run dev`. Netlify uses `netlify/functions/leads.mjs` and the settings in `netlify.toml`; add `MAIL_*` variables in Netlify's Functions environment and deploy the `dist` build.

For Gmail, turn on 2-Step Verification and create an App Password from your Google Account security settings. Use that generated password as `MAIL_PASS`, not the normal Gmail password. Revoke any App Password that has been shared or exposed, then create a new one.

## Landing page structure and SEO

See [docs/landing-page-structure.md](docs/landing-page-structure.md) for the landing page type, content flow from top to bottom, section roles, and SEO checklist.

For a thank-you page on a separate Netlify subdomain, deploy this project to two Netlify sites and set `VITE_THANK_YOU_URL` to the thank-you site's HTTPS root URL in the build environment of both sites. Until that is configured, successful forms use `/cam-on` on the current hostname.
