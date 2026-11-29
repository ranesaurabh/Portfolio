# Saurabh Rane — Portfolio

An Angular portfolio for Saurabh Rane featuring an animated, AI-inspired visual direction, responsive project cards with category filters, experience and skills sections, and a downloadable résumé.

The floating Bruno assistant answers common questions about the portfolio using locally maintained content; it does not call an external AI service.

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Build and test

```bash
npm run build
npm test -- --watch=false
```

The downloadable résumé is available at `public/saurabh-rane-resume.html`. Portfolio content, project filters, and Bruno's responses are maintained in `src/app/app.ts`; page structure is in `src/app/app.html`.
