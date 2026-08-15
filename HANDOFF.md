# Handoff — what the client must supply

Everything on this site is either a fact Vision Ventures has already published, or is
clearly marked as "ask us". Nothing has been invented. This is the list of gaps to close
before it goes live, ordered by how much each one costs you in lost sales.

## Blocking — the site should not go live without these

| # | Needed | Why it matters | Where it lands |
|---|---|---|---|
| 1 | **Confirm 242 1920 is WhatsApp-enabled** | Every primary button on all three pages opens `wa.me/6792421920`. If that number is not on WhatsApp, the main conversion path is dead. | `assets/js/vv.js` (`WA_NUMBER`) and every `wa.me` link |
| 2 | **Real product photography** | The fixtures are currently drawn illustrations. They are deliberate and they hold the dark-premium look, but a buyer spending FJ$150 wants to see the actual object. Five photos on a plain background is all it takes. | The five `<figure class="fixture">` blocks |
| 3 | **Street address, or confirmation there is no walk-in shop** | "Collection is arranged when you order" is currently doing the work of an address. If there is a counter, say where it is. | `contact.html`, and the JSON-LD `PostalAddress` in `index.html` |
| 4 | **Opening hours** | Deliberately omitted rather than guessed. Buyers ask this constantly. | `contact.html` channel grid |

## Important — costs you sales while missing

| # | Needed | Note |
|---|---|---|
| 5 | **Delivery policy** | Suva only, Viti Levu, or nationwide? Cost? The site currently says "ask us about getting it to you", which is honest but loses the buyer outside Suva. |
| 6 | **Payment methods** | Cash, bank transfer, M-PAiSA, card? Not mentioned anywhere yet. |
| 7 | **Warranty scope** | Your flyer states 1 year on the **mixer tap** only. The site says exactly that. If it covers the whole range, that is a much stronger claim and should be made everywhere. |
| 8 | **Water filter models and prices** | Currently shown as "Ask us". A price would convert better. |
| 9 | **Sensor tap specifics** | Power supply (mains or battery), spout height, models stocked. |
| 10 | **Hino Profia landing date** | The site says "Announced, not yet landed" because that is what Facebook says. Update the moment it clears. |

## Brand decisions to settle

These are not website problems, they are brand problems the website exposed.

1. **You have two logos in market.**
   - Navy + gold serif "VISION VENTURES ENTERPRISE" with the VVE monogram.
   - Blue + silver sans "VISION VENTURES — INNOVATE • INSPIRE • IMPACT".

   The site standardises on the **navy/gold serif**, because it is the more distinctive
   mark and the one that carries a premium price. Retire the other one, or demote it to
   an internal sub-brand.

2. **You have three taglines.**
   - "Quality you can see, service you can trust" (Facebook intro)
   - "Quality you can trust. Style you deserve." (flyer footer)
   - "Innovate • Inspire • Impact" (alt logo)

   The site uses the **first**, because it is the one your 824 followers have actually
   been reading. Pick one and use it everywhere.

3. **The product itself is branded "Vision Venture"** (singular, sans serif) on the tap
   body in your own photos. That is a third mark. Worth fixing on the next order.

4. **The logo on this site is a faithful redraw as SVG**, not your original file. Send the
   vector original (`.ai`, `.eps` or `.svg`) and it drops straight in and will be exact.

## Deliberately not included

- **No testimonials, star ratings or customer counts.** The Facebook page has 0 reviews.
  Inventing social proof is the fastest way to lose a customer who checks. Collect three
  real reviews and there is a place ready for them.
- **No founding story or founder photo.** Not known, so not written. A short honest
  paragraph would strengthen the About page considerably.
- **No cart or checkout**, by design. The business runs on messages; the site matches it.

## Technical notes

- Static HTML, CSS and one 3KB script. No framework, no build step, no dependencies.
- Fonts are self-hosted (61KB total), so no Google Fonts call and no layout shift.
- The contact form has **no backend**. It composes a WhatsApp message and hands it over.
  Nothing is stored and nothing sends until the customer presses send themselves.
- All text passes WCAG AA contrast; lowest measured ratio is 5.01:1 against a 4.5 floor.
- To change a price, edit the `plate__price` value in `index.html` and the matching
  `<option>` in `contact.html`. Two places, no build.
