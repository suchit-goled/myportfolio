# Suchit Goled — Developer Portfolio

React portfolio presenting software and embedded projects, technical case studies, education and certificates.

[Live portfolio](https://suchit-goled.vercel.app) · [Two-minute walkthrough](docs/DEMO.md) · [Validation](docs/VALIDATION.md)

| Home | Software case study | Mobile |
|---|---|---|
| ![Home](docs/screenshots/review-home.png) | ![Case study](docs/screenshots/review-project.png) | ![Mobile](docs/screenshots/review-mobile.png) |

## Implemented

React single-page application with React Router, CSS, Framer Motion, recruiter/developer profile selection, project case studies, certificates, contact links, resume download and GitHub activity. This repository contains the frontend; it does not implement a Node/Express backend, MongoDB database or admin CMS.

Software demo buttons link to the deployed applications, separately from source links. Those deployments may run older revisions. Case studies describe implementation and limitations without unsupported accuracy, productivity or latency figures. Decorative project indicators are illustrative, not live hardware or deployment telemetry.

## Setup and verification

Requirements: Node.js 22+ and npm.

```bash
git clone https://github.com/suchit-goled/myportfolio.git
cd myportfolio
npm ci
npm start
```

Open `http://localhost:3000`.

```bash
CI=true npm test -- --watchAll=false
npm run build
```

No login is required. Recruiter/profile selection is a viewing preference stored locally, not authentication. GitHub activity requires network access. No new production analytics configuration is required to review the site.

## Structure

`src/data/portfolioData.js` holds case-study content. `src/` contains pages and components, `public/` holds resume/media assets, and `docs/screenshots/` contains review screenshots.

## My contribution

Built the portfolio components, routing, presentation, responsive styles and case-study data. Project repositories provide the underlying code and evidence.

## Planned

More project demonstrations, accessibility/performance measurements and continued synchronization between case studies and the project implementations.
