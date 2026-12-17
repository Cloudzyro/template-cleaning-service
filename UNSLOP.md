# Unslop pass

Done with the unslop skill (unslop by Damir Sokolovsky, @heydamir, CC BY 4.0) on November 25, 2026.

## Audit

Light slop: built against the direction from the start, so this was polish mode. Signs found:

- The estimator ran past the first screen, so its result and "Book this clean" sat below the fold and the hero read as unfinished (`Estimator.astro`, hero padding in `index.astro`)
- The accent spread into decoration: every discount ("20% off", "15% off", "10% off") and the bullet dots beside the hero facts were soap blue (`Estimator.astro`, `index.astro`)
- "Every 2 weeks" wrapped onto two lines inside its segment, making that one option taller than the rest (`site.ts`)
- On the booking page the office floor-area row showed for homes too, because the row's grid display beat the `hidden` attribute (`global.css`), fixed before the first commit

No gradients, glows, gradient text, emoji, pill badges, uppercase tracked labels, 700+ weights, italic emphasis, trailing periods on labels, hype words, looping motion or `transition-all` were found.

## Direction

- Product: a home and office cleaning company in Chorlton, south Manchester, for people who want to know the price before they book
- Character: fresh, exact, reassuring
- World: folded linen, a clean counter, a printed checklist on a clipboard; cool, faintly blue whites with soap blue as the one accent
- Moments: the instant price estimator in the hero, with the price range that tweens as options change, and the room checklists
- Signature: a drawn tick in a rounded box, used only in the room-by-room checklists (and the logo)

## Changes

- Spacing: estimator gaps 20 to 16, segment rows 40 to 36, steppers 42 to 38, hero padding trimmed, so the whole estimator and its button fit the first screen at 1280 x 800
- Colour: discounts and hero fact dots moved to muted ink; blue now marks the primary buttons, the selected checklist ticks and links
- Copy: "Every 2 weeks" became "Biweekly" so all four frequency options sit on one line (the FAQ still spells out every two weeks)
- Type: no change needed (Lexend at 400 and 500, tabular figures on prices)
- Layout: first screen composed as a whole, headline centered against the estimator
- Details: no change needed (nested radii in the segmented controls, quiet hairlines)
- Motion: no change needed (only the price tween, which explains the change, and color transitions; reduced motion skips the tween)

screenshot-2: Services page, the standard and deep clean checklists room by room
screenshot-3: Booking form filled in from the estimator, with the estimate beside it

## UK edition (17 December 2026)

Rewritten for a British company: Pennyfield Home & Office Cleaning, Chorlton, Manchester. UK English, pounds including VAT, fortnightly visits, end of tenancy cleans, DBS-checked cleaners, office floor area in square metres, a postcode check that matches the outward code, Manchester drama phone number.
