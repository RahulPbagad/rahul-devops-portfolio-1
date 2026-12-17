# Rahul Bagad · Cloud & DevOps Portfolio

This is the design review build. It follows the reference portfolio's dark background, orange and blue heading, circular profile area and four-part summary.

## Run locally

Use Node.js 22 LTS or a supported later release.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Update content

Edit `src/data.js` for project details and approved profile assets and links. Put the approved profile image and public résumé PDF in `public/`, and set their root-relative paths in the profile configuration. Add employment dates, employers, education and certifications to `src/main.jsx` once verified against the CV. Confirm the BoardGame repository URL and end-to-end pipeline outcome before adding them.

## Vercel

After approving the preview, import the repository as a Vite project. Set the build command to `npm run build` and the output directory to `dist`. Select `main` as the production branch if that is the repository's default branch. No environment variables are required for this preview.
