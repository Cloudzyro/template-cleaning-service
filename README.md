# Pennyfield: Astro cleaning service website template

A home and office cleaning website with an instant price estimate, room-by-room checklists, areas covered with a postcode check, a guarantee and FAQ, and a booking form that picks up the visitor's estimate. Static, fast, and no server needed.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-cleaning-service)

## What's included

- Home page with an instant price estimator: home or office, standard, deep or end of tenancy, bedrooms and bathrooms (or floor area in square metres for offices), how often (with recurring discounts) and extras. The price range updates as people choose, entirely in the browser
- "Book this clean" carries every choice and the estimate to the booking form
- Services page with a checklist for every room of every service, extras with prices, and what isn't included
- Areas page with a drawn map, neighbourhoods and postcodes, and a postcode check that matches the first half of a UK postcode
- Guarantee and FAQ page
- Booking form: the clean, date and time window, address, access notes and contact details
- Cleaning service structured data (schema.org) with areas served, Open Graph tags, sitemap, robots.txt, favicon and a 404 page
- Responsive down to 360px, keyboard friendly, reduced motion respected

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview
```

## Make it yours

- **Content:** everything is in `src/data/site.ts`: the business name, phone, email, address, office hours, the services and their checklists, the guarantee, FAQ, service areas (with the map shapes) and time windows.
- **Prices:** `pricing` in `src/data/site.ts` holds the base price per service, the price per bedroom and bathroom, the office price per square metre and minimum (prices in pounds, including VAT), recurring discounts, extras, and how wide the estimate range is. The estimator and the services page both read from it.
- **Booking form:** set `PUBLIC_FORM_ENDPOINT` to a form endpoint from Formspree, Basin, a Supabase function or similar. The form sends `kind`, `service`, `frequency`, `bedrooms` and `bathrooms` (homes) or `sqft` (offices, in square metres), `extras`, `estimate`, `date`, `window`, `address`, `access`, `name`, `email` and `phone` as form data. With no endpoint set, the form shows a short note and opens the visitor's email app addressed to the email in `src/data/site.ts`.
- **Site address:** set `SITE_URL` (for example `https://www.brightwellclean.com`) so the sitemap, canonical links and social previews use your domain.
- **Colours and fonts:** colours are CSS variables at the top of `src/styles/global.css`. The font is Lexend, self-hosted with Fontsource and imported in `src/layouts/Base.astro`.
- **Social preview image:** replace `public/og.png` (1200 x 630).

Environment variables are read at build time. Locally, put them in `.env` (see `.env.example`):

```bash
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-id
SITE_URL=https://www.brightwellclean.com
```

## Deploy

Click the Deploy button above, or push your own copy to GitHub and connect it in the Cloudzyro console. Add the environment variables in your site's settings. The build command is `pnpm build` and the output folder is `dist/`, a plain static site.

## Stack

- Astro 7 (static output)
- @astrojs/sitemap
- Fontsource (Lexend)
- TypeScript, plain CSS

MIT licensed. See [LICENSE](./LICENSE).
