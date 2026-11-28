# Lakshmi Narayana Uda — React Portfolio

A responsive React + Vite portfolio designed for GitHub Pages.

## 1. Run locally

Install Node.js (LTS), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 2. Personalize before publishing

Edit `src/App.jsx`:

- Replace `your-email@example.com` with your public email.
- Replace the LinkedIn URL with your actual profile URL.
- Review the experience entries and dates carefully.
- Add or remove projects based on what you can confidently explain in an interview.
- Add your resume PDF as `public/Lakshmi-Narayana-Resume.pdf`. If you do not add it, remove or change the View resume link.

The portfolio intentionally describes project work as hands-on practice and does not claim that every listed tool is an advanced professional skill.

## 3. Publish with GitHub Pages

Recommended repository name: `luckysuie.github.io`

1. Create a **public** repository on GitHub named exactly `luckysuie.github.io`.
2. Upload the contents of this project folder to the repository root (not the enclosing folder).
3. Make sure the default branch is `main`.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment → Source**, select **GitHub Actions**.
6. Open the **Actions** tab. The workflow named `Deploy React portfolio to GitHub Pages` should run after your push.
7. When the workflow finishes successfully, visit `https://luckysuie.github.io`.

Every push to `main` will build and deploy the updated site.

## 4. Test production build locally

```bash
npm run build
npm run preview
```

## Notes

- This project uses `base: '/'` because the recommended repository is the user site repository `luckysuie.github.io`.
- If you choose a different repository name such as `portfolio`, change `base` in `vite.config.js` to `/portfolio/` before deploying.
- GitHub Pages is suitable for static front-end sites. Do not put passwords, API keys, private tokens or secrets in React code.
- The email and LinkedIn details are placeholders until you replace them.
