# v0-gantt-chart-app

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_OzCvKjpkMeYk0UDbkliypJ4FqApf)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

<a href="https://v0.app/chat/api/kiro/clone/antonio-ghiotto/v0-gantt-chart-app" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>

## Backend API per import XML

Il progetto espone un endpoint backend Next.js per trasformare dati XML di pianificazione in un payload JSON riutilizzabile da altre applicazioni JavaScript.

### Endpoint

```http
POST /api/gantt/parse
Content-Type: application/xml
Accept: application/json
```

### Esempio richiesta

```xml
<project name="Progetto Demo">
  <tasks>
    <task id="1" text="Analisi" start="2026-04-01" end="2026-04-10" progress="100" />
    <task id="2" text="Sviluppo" start="2026-04-11" end="2026-04-30" progress="40" dependencies="1" />
  </tasks>
</project>
```

### Esempio chiamata JS

```js
const response = await fetch("https://example.com/api/gantt/parse", {
  method: "POST",
  headers: {
    "Content-Type": "application/xml",
    Accept: "application/json",
  },
  body: xmlString,
})

const project = await response.json()
```

La risposta contiene `tasks`, `timeline` e `meta`. Ogni task supporta `id`, `text`, `start`, `end`, `level`, `parent`, `expanded`, `dependencies`, `color` e `progress`.

### Import/export dalla UI

La toolbar del Gantt include i pulsanti `Salva XML` e `Carica XML`. `Salva XML` scarica lo stato corrente del diagramma come file `.xml`; `Carica XML` permette di selezionare un file XML locale, validarlo tramite `/api/gantt/parse` e sostituire i dati visualizzati con quelli importati.
