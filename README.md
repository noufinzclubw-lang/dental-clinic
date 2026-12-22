# UK dental clinic website template

Next.js (App Router), TypeScript, Tailwind CSS, GSAP and Lenis. Every page is statically generated.

## Run it

```bash
npm install
npm run dev                 # http://localhost:3000
npm run build && npm start  # production
npm run check               # after a build: links, titles, structured data, wording
```

Node 20 or later. To deploy, import the folder into Vercel and set the variables from `.env.example`.

## Change the client

Edit `config/clinic.ts`. Nothing else needs to change.

1. Set `name`, `legalName`, `companyNumber`, address, `geo`, phone numbers, email and `hours`.
2. Set `care` to `private`, `nhs` or `mixed`, and `nation`. NHS wording, charges and the regulator follow.
3. Replace the logo files in `public/brand`, or set `logo.light` and `logo.dark` to `""` to show the icon and name as text.
4. Set `theme` colours. Keep `pine` and `ink` dark, and `paper` light, so that text stays readable.
5. Update `team`, `fees`, `membership`, `reviews` and `areas`. Remove `sample: true` from each real entry.
6. Run `npm run build`, then `npm run check -- Alder Manchester 0161` to find leftovers.

`demoMode: true` adds the banner, the Sample tags and `noindex`. When it is `false`, anything still marked `sample: true` disappears, along with its page and menu link.

## Film and video

All footage is free stock from Mixkit (Stock Video Free License, commercial use allowed). People shown are models, and the footer says so.

- **Hero:** `public/video/hero.mp4` and `hero-m.mp4` (phones), with posters `public/img/hero.webp` and `hero-m.webp`.
- **Scroll film:** numbered frames in `public/film/desktop` (1600px wide) and `public/film/mobile` (9:16). Optional `public/film/large`. The six steps each cover one sixth of the frames. Replace the frames, then rebuild. Also replace `public/img/step-1.webp` to `step-6.webp`, which reduced-motion visitors see.
- **Section clips:** `public/video/NAME.mp4` and a tall `NAME-p.mp4`, with posters of the same name in `public/img`.

```bash
ffmpeg -i film-16x9.mp4 -vf "fps=8,scale=1600:-2:flags=lanczos" -c:v libwebp -quality 58 public/film/desktop/f_%04d.webp
ffmpeg -i film-9x16.mp4 -vf "fps=5,scale=720:-2:flags=lanczos" -c:v libwebp -quality 55 public/film/mobile/f_%04d.webp
```

## Enquiries

Set `RESEND_API_KEY`, `ENQUIRY_FROM` and `ENQUIRY_TO`. Without them, a demo site accepts the form and says nothing was sent, and a live site shows an error with the phone number. Turnstile, the CRM webhook and Google Analytics are optional. The built-in rate limit is kept per server instance, so add a Vercel Firewall rule for `/api/enquiry` on busy sites.

## Before going live

- [ ] Clinic, company, address, map position, phone, WhatsApp, email and hours
- [ ] Parking, transport and step-free details in `visit`
- [ ] Logo, colours and stock footage, ideally replaced with the clinic's own
- [ ] Team names, photos, biographies, qualifications and GDC numbers
- [ ] Fees, membership plans, exclusions and terms
- [ ] Reviews, with a link to each source
- [ ] Area pages, with checked directions
- [ ] `nhsPlacesOpen`, `acceptingNewPatients`, `services.sedation`, `replyTime` and `finance`
- [ ] `regulatorUrl`, linking to the clinic's own listing
- [ ] NHS charges, checked against nhs.uk
- [ ] Clinical review of every treatment page and article by a named clinician
- [ ] Legal review of the privacy, cookies, terms, accessibility and complaints pages
- [ ] `NEXT_PUBLIC_SITE_URL`, email keys and Turnstile keys
- [ ] `lastUpdated`, then `demoMode: false`
