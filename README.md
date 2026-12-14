# Althia Gimarino’s portfolio

A Next.js developer portfolio for Althia Grace P. Gimarino. The site includes internship and academic experience, an interactive 28-key skills keyboard, eight projects, a certificate gallery, a résumé page, and a contact form. The existing GitHub Pages files remain in the repository. The Next.js site serves its reviewed assets from `public/`.

## Local development

Use Node.js 22 or newer and pnpm 10.30.3. With Corepack, run the same commands as `corepack pnpm <command>` if the `pnpm` shim is unavailable.

```sh
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm dev
```

Open [localhost:3000](http://localhost:3000). To run the production build locally, run `pnpm start` after `pnpm build`.

## Environment

Copy `.env.example` to `.env.local`. The site works with the direct email link while the form is unconfigured. Keep the API credentials in server-side environment variables.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Public origin, including `https://`. Sets canonical URLs and the sitemap. Vercel’s production hostname is the fallback. |
| `RESEND_API_KEY` | Resend API key with sending access for the verified domain. |
| `CONTACT_FROM` | Verified sender, for example `Portfolio <portfolio@your-verified-domain.example>`. Replies go to the visitor’s email address. |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint used for distributed rate limiting. |
| `UPSTASH_REDIS_REST_TOKEN` | REST token for the same Upstash database. |

The contact endpoint validates submissions with Zod, uses a honeypot, limits incoming request size, and allows four submissions per trusted Vercel IP in a rolling 15-minute window. Local traffic without a Vercel IP shares a rate-limit bucket. A successful response means Resend accepted the message for delivery. Actual receipt can be confirmed in the destination inbox or in the Resend dashboard.

## Content and assets

- Edit personal details, availability, and links in `src/data/config.ts`. Edit project data, experience, certifications, or key mappings in the other files under `src/data/`.
- The portrait is in `public/assets/profile/profile.webp`. Replace it with a new approved portrait at the same path.
- Place approved project images in `public/assets/projects/<project-id>/`. Prefix filenames with `01-`, `02-`, and so on to set gallery order. The first image is the project cover. WebP, PNG, JPEG, and AVIF are supported.
- Place the actual two-page PDF at `public/assets/resume/Althia_Grace_Gimarino_Updated_Resume.pdf`. The résumé page will show a desktop viewer and offer a direct PDF link and download button.
- Place actual certificate images under `public/assets/certificates/` using these basenames with an image extension: `advanced-infinit`, `office-etiquette`, `innovative-culture`, `gender-sensitivity`, and `pre-deployment`. Adding the images enables their preview, zoom, and previous/next controls.
- The current asset set includes the portrait, updated PDF résumé, five certificate images, and screenshots for Katipunan, CCDC Connect, TheKingsVault, SonoKidney AI, and Document Tracking. The project gallery uses a selection of the existing images, with crops to exclude account or record details and unverified SonoKidney labels or scores. Add approved ResumeIQ and Cacao XAI media and the updated Money Glitch screenshots to complete the gallery.
- Add public project links only after confirming the intended audience. The Panabo City Hall Document Tracking System card uses screenshots.

After updating production assets, rebuild so the static pages include them.

## Deploy to Vercel

1. Import the repository into Vercel and choose the Next.js preset with the repository root as the project root. Select a supported Node.js version (22 or newer). Vercel uses the pnpm lockfile to install dependencies.
2. Set `SITE_URL` to the public production origin. To enable the contact form, verify a sender domain in Resend, create a sending key, provision an Upstash Redis database, and add the four contact variables in Vercel.
3. Deploy, then check the production sitemap, mobile navigation, skills keyboard, and galleries. Once the contact credentials are active, submit a test message and confirm receipt and Reply-To. Preview deployments disallow crawling through robots.txt.

[Vercel Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Resend domain setup](https://resend.com/docs/dashboard/domains/introduction)

## Credits

The skills keyboard adapts Naresh Khatri’s [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio/tree/0e9698831d68cbc5c1bab3d48a6de884fbe6a270) keyboard model, case geometry, scene logic, and selected technology logos. The dialog adapts its shadcn/ui dialog. The original [MIT license](LICENSE) accompanies this project.

