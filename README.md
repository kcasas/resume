# Karl Dominik Casas — Resume

An Astro resume based on [Minimalist Portfolio JSON](https://github.com/midudev/minimalist-portfolio-json).

## Local preview

Install Node.js 22.23.4 or newer and npm 9.6.5 or newer, then run:

```sh
npm ci
npm run dev
```

Open <http://localhost:4321/resume/>. Run `npm run build` to type-check and build the site, or `npm run preview` to preview a production build.

## Editing

Edit `cv.json` to update the resume. Work experience and education use a `period` string, so partial or unknown dates do not need to be invented. Replace `public/profile.png` to update the profile picture.

## Deployment

The site is configured for `https://kcasas.github.io/resume/`. In GitHub repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The deployment workflow builds and publishes pushes to `master` and `gh-pages`; it can also be run manually. Change `site` and `base` in `astro.config.mjs` if deploying elsewhere.

## Credits and licenses

The Astro design is adapted from [Minimalist Portfolio JSON](https://github.com/midudev/minimalist-portfolio-json), by [midudev](https://midu.dev), based on a design by [Bartosz Jarocki](https://github.com/BartoszJarocki/cv). Its license is in `LICENSE-minimalist-portfolio.txt`; the license for assets retained from the previous theme is in `LICENSE.txt`. The bundled font license is in `src/assets/fonts/OFL.txt`.

Additional skill icons are from [theSVG](https://github.com/glincker/thesvg) and [Devicon](https://github.com/devicons/devicon). Their licenses are in `public/icon-licenses.txt`.
