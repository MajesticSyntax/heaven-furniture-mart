# HEAVEN – Furniture Mart

A landing page for **Heaven Furniture Mart**, a bespoke furniture brand in Chattogram, Bangladesh. Built for the RACDOX Hackathon.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

[Features](#features) · [Visitor paths](#visitor-paths) · [Sections](#page-sections) · [Setup](#getting-started) · [Structure](#project-structure) · [Contact](#contact)

## Features

- Single-page, responsive layout with scroll animations and smooth anchor navigation
- Catalog, lookbook and contact modals
- WhatsApp quote requests, click-to-call and a Google Maps showroom link
- Milestones timeline, managing director’s message and customer reviews carousel

## Visitor paths

```mermaid
flowchart LR
  Header --> Contact[Contact form]
  Header --> Catalog[Catalog modal]
  Header --> Lookbook
  Hero --> Catalog
  Hero --> Lookbook
  Intro[Brand intro] --> Lookbook
  Grid[Catalog section] --> Lookbook
  Catalog --> Contact
  CTA[Call to action] -.-> WhatsApp
  CTA -.-> Maps[Google Maps]
  CTA -.-> Phone
  Footer -.-> WhatsApp
  Footer -.-> Phone
  Footer -.-> Email
```

Solid arrows open a modal. Dashed arrows leave the site.

## Page sections

<details>
<summary><b>Show all 10 sections</b></summary>

1. Hero
2. Brand intro
3. Collection snapshot
4. Catalog
5. Why choose Heaven
6. Milestones
7. Message from the Managing Director
8. Customer reviews
9. Call to action
10. Footer

</details>

## Tech stack

React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion and Lucide icons. Deployed with a Vercel configuration.

## Getting started

You need Node.js 20 or newer. No API key or environment variables are required.

```bash
git clone https://github.com/MajesticSyntax/heaven-furniture-mart.git
cd heaven-furniture-mart
npm --prefix "herosection 01" install
npm run dev
```

Then open http://localhost:3000.

| Command (from the repo root) | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `herosection 01/dist` |
| `npm run preview` | Preview the production build |
| `npm --prefix "herosection 01" run lint` | Type-check the project |

## Project structure

<details>
<summary><b>Show folder tree</b></summary>

```
├── herosection 01/          # The main app (all 10 sections)
│   └── src/
│       ├── components/      # Sections and modals
│       ├── data/            # Catalog, milestone and review content
│       ├── assets/images/
│       └── App.tsx          # Page composition
├── brand intro 02/ … footer 10/   # Standalone prototypes of each section
├── armchairs/ beds/ chairs/ nightstands/ sets/ sofas/ tables/   # Product photos
├── package.json             # Root scripts that forward to the main app
└── vercel.json              # Deployment config
```

</details>

## Deployment

Import the repository into [Vercel](https://vercel.com) with the root directory left as the repo root. `vercel.json` already sets the install, build and output paths.

## Known limitations

- The contact form is a front-end demo: submissions are not sent or stored anywhere. Use the WhatsApp or phone links for real enquiries.

