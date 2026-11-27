# Rajlaxmi Singh — Portfolio

Personal portfolio for Rajlaxmi Singh, Backend Software Engineer. The site is built with HTML, CSS, and vanilla JavaScript; the contact form uses a small Express API and Gmail SMTP.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
cp .env.example .env
```

Set `SMTP_PASSWORD` in `.env` to a Gmail app password, then start the site:

```sh
npm start
```

Open [http://localhost:4173](http://localhost:4173). The local Express server is `dev-server.js`; it serves the static site and `/api/contact`. Run the contact API tests with:

```sh
npm test
```

Never commit `.env` or publish SMTP credentials.

## Update portfolio content

- Edit career details, skills, projects, and links in `assets/data/profile.js`.
- The HTML resume is generated from `assets/data/profile.js`; keep `rajlaxmi_resume.pdf` updated with the same details and contact email.
- Keep `index.html`, `robots.txt`, and `sitemap.xml` in sync if the public URL changes.

## Deploy

### Vercel

Import this repository and use the repository root as the project root. [vercel.json](./vercel.json) disables framework detection and serves the repository root as static files, with `api/contact.js` deployed as a serverless function. No build command is needed. Add these environment variables in the Vercel project settings:

```text
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=rajlaxmi.rm2@gmail.com
SMTP_PASSWORD=<Gmail app password>
EMAIL_FROM=FitConsole <rajlaxmi.rm2@gmail.com>
```

The contact API is available at `/api/contact`.

### GitHub Pages

In repository **Settings → Pages**, choose **Deploy from a branch**, select `main`, and choose the root folder. GitHub Pages serves the static portfolio, but does not run the contact API; the form falls back to a prefilled email link.
