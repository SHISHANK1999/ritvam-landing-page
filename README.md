# Ritvam — Enterprise AI Governance & Infrastructure

Ritvam is a human-led, editorial landing page for an AI infrastructure and governance platform. It communicates the four supplied product foundations — Governance, Observability, Context, and Inference — without inventing integrations, certifications, customers, or performance claims.

## Product understanding

Ritvam gives enterprise security, compliance, engineering, and technology teams a control plane for responsible AI operations: policy and approvals, workload visibility, organizational context, and flexible model execution.

## Technology

- Next.js 14 App Router with React 18 and TypeScript strict mode
- Tailwind CSS for build-time tooling, with a compact CSS variable-based design system
- Lucide React for consistent interface icons
- No external runtime API or analytics dependency

## Structure

`app/layout.tsx` owns metadata and the document shell. `app/page.tsx` contains the page composition and the small interactive client surface: architecture selection, theme persistence, responsive navigation, and demo form submission. `app/globals.css` defines the visual system, responsive layout, diagrams, and reduced-motion behavior.

## Design decisions

The interface uses a restrained green-led color system, strong typography, generous whitespace, and an editorial grid. The architecture explorer is a useful tabbed product explainer rather than a decorative monitoring console. Capability sections use small conceptual workflow views instead of fabricated product screenshots or customer telemetry. Light and dark modes use shared structure with intentionally tuned surface and text tokens.

## Interactions

- Select any of the four architecture nodes or foundation tabs to update the active capability state.
- Navigation and footer links scroll to real page sections.
- Theme toggle persists `ritvam-theme` in local storage and falls back to system preference.
- Demo form validates required fields and email format in the browser with field-level error messages. It only submits when an endpoint is configured; otherwise it shows a clear not-connected message and never displays a false success state.

## Accessibility and responsive strategy

The page uses semantic sections, headings, form labels, visible focus styles, `aria-label`/`aria-pressed`/`aria-expanded` on controls, keyboard-friendly native buttons and links, responsive mobile navigation, and `prefers-reduced-motion` support. Layout breakpoints are designed for 360px, 390px, 768px, 1024px, and desktop widths with no intentional horizontal overflow.

## Environment variables

Optional:

```bash
NEXT_PUBLIC_RITVAM_DEMO_ENDPOINT=https://your-form-endpoint.example/api/demo
```

The endpoint receives a JSON `POST` body with `name`, `email`, `company`, `role`, and `message`. Configure CORS and server-side validation in the receiving service. Without the variable, the UI clearly reports that submissions are not connected yet.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks and production build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

The production build is static-renderable and ready for Vercel. No deployment was performed as part of this task.

## Vercel deployment

1. Import the repository in Vercel.
2. Keep the framework preset as Next.js and the default build command `next build`.
3. Add `NEXT_PUBLIC_RITVAM_DEMO_ENDPOINT` in Project Settings → Environment Variables if the demo form should submit.
4. Deploy and verify the generated production URL at the required viewport sizes.

## Trade-offs

The page keeps all visuals code-native and dependency-light, so there are no heavy image assets to optimize or maintain. The complete landing page is intentionally a single route because the brief specifies one marketing experience. The demo form is endpoint-configurable rather than coupled to a provider, which keeps deployment portable but requires a receiving service to be supplied separately.
