# Mocksville Barbershop — website

Static website for Mocksville Barbershop (68 Court Square, Mocksville, NC), hosted on Netlify. It's set up the same way as the House of Styles site: plain HTML, CSS and JS in `public/`. The one addition is a tiny build script, so barber info lives in a single file.

```
MocksvilleBarbershop/
├── src/
│   ├── config.mjs      ← EDIT THIS: barbers, phone numbers, booking links, address
│   ├── components.mjs  ← shared header, footer, barber card, icons, SEO tags
│   └── pages.mjs       ← page layouts (home, barber pages, book, privacy, accessibility, 404)
├── public/             ← the finished website (this is what Netlify publishes)
│   ├── assets/css/style.css   ← all styling (colors & fonts at the top)
│   ├── assets/js/main.js      ← mobile menu, scroll effects
│   └── assets/images/         ← photos (barbers/ holds the headshots)
├── originals/          ← full-size original photos from the old site
├── build.mjs           ← turns src/ into public/*.html  (no installs needed)
└── netlify.toml        ← Netlify settings + redirects from the old WordPress URLs
```

## Pages

| URL | Page |
|---|---|
| `/` | Home: hero, appointment info, barbers, about, booking steps, map, CTA |
| `/barbers/todd-earnhardt/` | Todd's profile |
| `/barbers/jody-blackwelder/` | Jody's profile |
| `/barbers/amanda-dwiggins/` | Amanda's profile |
| `/book/` | "Book an Appointment": choose a barber, one click to their booking page |
| `/privacy/`, `/accessibility/` | Policies |

## Making changes

1. **Barber info, phone numbers, booking links:** edit `src/config.mjs`.
2. **Colors or fonts:** edit the `:root` block at the top of `public/assets/css/style.css`.
3. **Barber photo:** save a portrait JPG (4:5 ratio, about 800×1000) as
   `public/assets/images/barbers/<name>.jpg`, plus a 500×625 copy as `<name>-500.jpg`.
   To show a placeholder instead, delete the `photo:` line for that barber in `config.mjs`.
4. **Add a barber:** copy one barber block in `config.mjs` and change the details. The homepage card, profile page, booking page, footer and sitemap all update automatically.

Then rebuild and preview:

```bash
cd ~/Downloads/MocksvilleBarbershop
node build.mjs
python3 -m http.server 8765 -d public     # open http://localhost:8765
```

Publish:

```bash
netlify deploy --prod
```

## Notes

- No prices, hours, or services are listed because none were confirmed. Add them to `config.mjs` and `pages.mjs` if the shop wants them.
- The black-and-white portraits on the current WordPress homepage look like stock photos, so this site uses the real barber photos from the old About and profile pages. Fresh, matching headshots would be the single biggest upgrade.
- `netlify.toml` redirects old WordPress paths (`/toddearnhardt/`, `/about/`, etc.) to the new pages.
