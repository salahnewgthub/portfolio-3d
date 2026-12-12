# Salahuddin Muhammad — AI Agent & Automation Developer Portfolio

This project is a premium, dark-mode portfolio for Salahuddin Muhammad, focused on AI agents, workflow automation, creative frontend development, and immersive digital experiences.

## What this portfolio highlights

- Agentic AI and automation work
- Practical workflow systems and AI-powered tools
- Interactive 3D and creative frontend development
- A portfolio-grounded RAG assistant with ranked retrieval, Gemini generation, and source labels
- Educational and product-minded thinking
- Clear, direct paths to connect on GitHub, LinkedIn, and WhatsApp

## Stack

- React + Vite
- GSAP
- Three.js / React Three Fiber
- Lucide React
- Gemini Flash answer generation through a Vercel serverless function; the Gemini API key stays server-side
- CSS custom design system

## Local development

```bash
npm install
npm run dev
```

For local development with the serverless RAG endpoint, use `vercel dev` and
configure `GEMINI_API_KEY` in the linked Vercel project or `.env.local`. The key
is used only by the serverless API and is never sent to the browser. The default
Gemini model is `gemini-3.5-flash-lite`; set `GEMINI_MODEL` on the server to choose
another model available to your Google AI Studio account.

## Production build

```bash
npm run build
```

## Notes

- This portfolio prioritizes credibility over hype.
- Project claims remain aligned with the actual work and current status.
- The design uses a premium dark aesthetic while keeping performance and accessibility in mind.
