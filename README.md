# Raul Chavez — Portfolio

Personal portfolio site built with vanilla HTML, CSS, and JavaScript. Deployed on Vercel.

## Stack

- HTML / CSS / JS — no frameworks
- Vercel — hosting + serverless functions
- Formspree — contact form email delivery (proxied via `/api/contact`)

## Local Development

Since the contact form uses a Vercel serverless function, use the Vercel CLI to run locally:

```bash
npm i -g vercel
vercel dev
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `FORMSPREE_ID` | Your Formspree form ID from the dashboard |

## Deployment

Push to GitHub and connect the repo to Vercel. Add environment variables in the Vercel dashboard under **Settings → Environment Variables**.

Every push to `main` auto-deploys.
