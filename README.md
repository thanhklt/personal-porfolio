# Thanh Nguyen’s portfolio

A React and Vite portfolio with five pages, project and article detail routes, and a contact form demo.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/`. Configure the static host to serve `index.html` for application paths that don’t match a file so direct visits and reloads work on routes such as `/about` and `/projects/xbike-mrp-system`. React Router renders the site’s 404 page for unknown application paths.

## Update the content

- `src/data/profile.js` holds the profile, skills, education, and contact details. The site links to Thanh’s [GitHub profile](https://github.com/thanhklt). The GPA, email, and LinkedIn details are sample values. Set the real email and change `emailIsSample` to `false` to open a prefilled draft in the visitor’s email app. Add confirmed social URLs to enable the remaining profile actions.
- `src/data/projects.js` and `src/data/articles.js` hold the listings and write-ups. Update each entry’s text, tags, and cover there. xBike MRP System, MongoDB to BigQuery Pipeline, and Portfolio Website link to their GitHub repositories. A project with `github: null` has no repository action. Use `url` for a live project link when available.
- `public/images/` contains the original SVG artwork. The shared accent and theme tokens are in `src/styles/base.css`.

The contact form validates all four fields and shows demo feedback while the sample email is configured. Dark mode is the default. The intro plays on direct visits and reloads, with a skip control and reduced-motion support.
