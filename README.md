# NOCTRA S1

A cinematic product website for NOCTRA S1, a fictional premium wireless speaker. The experience presents the approved Higgsfield scenes as one continuous, reversible scroll-controlled product film.

## Live website

[View NOCTRA S1](https://noctra-s1-cinematic.vercel.app/)

## Experience

- One persistent cinematic stage rather than separate video sections
- Forward scroll advances the film, backward scroll reverses it, and stopped scroll holds the current frame
- Editorial product storytelling layered over the approved NOCTRA visual sequence
- One optimized H.264 master with dense keyframes for responsive seeking

## Technology

- React 19 and vinext
- GSAP, `@gsap/react`, and ScrollTrigger
- Static production export hosted on Vercel

## Local development

Node.js 22.13 or newer is required.

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

## Production checks

```bash
npm run build
npm run lint
```

The Vercel build runs the static export and publishes `dist/client`.

## Project assets

- Approved stills: `assets/noctra-film-higgsfield/`
- Approved transition sources: `assets/noctra-film-higgsfield/transitions/`
- Published web media: `public/media/`
- Production guide: `documentation/NOCTRA-S1-Cinematic-Website-Production-Guide.docx`
