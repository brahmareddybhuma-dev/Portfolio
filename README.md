# Portfolio

Responsive React portfolio for Brahma Reddy Bhuma, built with Vite.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`. Existing portfolio images, Bootstrap styles, Font Awesome icons, and responsive styles are bundled from the repository. The **Download resume** action serves the provided PDF from `public/Brahma-Reddy-Bhuma-Resume.pdf`.

## GitHub Pages

The GitHub Actions workflow builds and deploys `dist/` on pushes to `main`. In the repository’s **Settings → Pages**, set the build and deployment source to **GitHub Actions**. For the account-level URL `https://brahmareddybhuma-dev.github.io/`, the repository must be named `brahmareddybhuma-dev.github.io`; Vite builds with `/` as its production base path.
