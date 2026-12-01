# Roxy Bhuiyan | Developer Portfolio

A Next.js portfolio for Md Majadul Islam (Roxy Bhuiyan) with prerendered project case studies for Traffixly and TravelCall.

## Run locally

Use Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run build` for a production build and `npm start` to serve it.

## Update the portfolio

- Edit profile links, experience, skills, and case-study details in `app/content.ts`.
- Edit homepage sections in `app/page.tsx` and styling in `app/globals.css`.
- Replace the downloadable résumé in `public/roxy-bhuiyan-resume.pdf`. Project screenshots live in `public/images`.

## Deploy

Import the repository into Vercel using its Next.js preset. Vercel supplies the hostname for social previews. Set `SITE_URL` to an absolute URL if you want to use a different domain or self-host. The public pages are prerendered by Next.js and the contact links work without a server-side form.
