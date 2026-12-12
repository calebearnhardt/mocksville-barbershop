// Reusable building blocks shared by every page.
import { site, barbers } from './config.mjs';

export const year = new Date().getFullYear();

// ---------- helpers ---------------------------------------------------------
export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const tel = (phone) => `tel:+1${phone.replace(/\D/g, '')}`;
export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

const NEW_TAB = 'target="_blank" rel="noopener"';
const newTabNote = '<span class="sr-only"> (opens in a new tab)</span>';

// ---------- icons (Lucide, inlined so there are no extra requests) ----------
const ICONS = {
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  chair: '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2M19 18v2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
};
export const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

// ---------- small pieces ----------------------------------------------------
export const eyebrow = (text, cls = '') => `<p class="eyebrow ${cls}">${text}</p>`;
export const stripe = (cls = '') => `<div class="pole-stripe ${cls}" aria-hidden="true"></div>`;

/** False when a barber has `acceptingNewClients: false` or no booking link. */
export const isBookable = (b) => b.acceptingNewClients !== false && !!b.booking?.url;
export const bookableBarbers = () => barbers.filter(isBookable);

export const notAcceptingBadge = (cls = '') =>
  `<p class="not-accepting ${cls}">${icon('user')}<span>Not currently accepting new clients</span></p>`;

export const bookButton = (b, { cls = 'btn btn--primary', label } = {}) =>
  isBookable(b)
    ? `<a class="${cls}" href="${esc(b.booking.url)}" ${NEW_TAB}>${label || `Book with ${b.first}`}${newTabNote}</a>`
    : '';

export const phoneLink = (b, cls = 'phone-link') =>
  b.phone ? `<a class="${cls}" href="${tel(b.phone)}">${icon('phone')}<span><span class="sr-only">Call ${esc(b.first)} at </span>${b.phone}</span></a>` : '';

export const directionsButton = (cls = 'btn btn--outline-dark', label = 'Get Directions') =>
  `<a class="${cls}" href="${esc(site.directionsUrl)}" ${NEW_TAB}>${icon('pin')}${label}${newTabNote}</a>`;

/** Barber photo, or a clean placeholder if no photo is set in config. */
export const barberPhoto = (b, { eager = false, sizes = '(min-width: 1100px) 360px, (min-width: 700px) 45vw, 92vw' } = {}) => {
  if (!b.photo) {
    const initials = b.name.split(' ').map((p) => p[0]).join('');
    return `<div class="photo-placeholder" role="img" aria-label="Photo of ${esc(b.name)} coming soon"><span>${initials}</span><small>Photo coming soon</small></div>`;
  }
  const srcset = b.photoSmall ? `srcset="${b.photoSmall} 500w, ${b.photo} 800w" sizes="${sizes}"` : '';
  return `<img src="${b.photo}" ${srcset} width="800" height="1000" alt="${esc(b.photoAlt)}" style="object-position:${b.photoPosition || '50% 25%'}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};

// ---------- barber card -----------------------------------------------------
export const barberCard = (b, i = 0) => `
<article class="barber-card reveal" style="--d:${i * 90}ms">
  <a class="barber-card__media" href="/barbers/${b.slug}/" tabindex="-1" aria-hidden="true">${barberPhoto(b)}</a>
  <div class="barber-card__body">
    ${eyebrow(b.title)}
    <h3 class="barber-card__name"><a href="/barbers/${b.slug}/">${b.name}</a></h3>
    ${isBookable(b) ? '' : notAcceptingBadge()}
    ${b.phone ? `<ul class="barber-card__meta"><li>${phoneLink(b)}</li></ul>` : ''}
    <div class="barber-card__actions">
      ${isBookable(b)
        ? `${bookButton(b, { cls: 'btn btn--primary btn--block' })}
      <a class="link-arrow" href="/barbers/${b.slug}/">View ${b.first}’s profile ${icon('arrowRight')}</a>`
        : `<a class="btn btn--outline-light btn--block" href="/barbers/${b.slug}/">View ${b.first}’s profile</a>`}
    </div>
  </div>
</article>`;

// ---------- header / footer -------------------------------------------------
const NAV = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'barbers', label: 'Our Barbers', href: '/#barbers' },
  { key: 'about', label: 'About', href: '/#about' },
  { key: 'book', label: 'Book an Appointment', href: '/book/' },
];

export const header = (active) => `
<header class="site-header" id="top">
  <div class="container site-header__inner">
    <a class="brand" href="/" aria-label="${site.name}, home">
      <img src="/assets/images/emblem-160.png" width="44" height="44" alt="">
      <span class="brand__name">Mocksville <span>Barbershop</span></span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul>
        ${NAV.map((n) => `<li><a href="${n.href}" data-nav="${n.key}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
      <a class="btn btn--primary btn--sm site-nav__cta" href="/book/">Book Now</a>
    </nav>
    <a class="btn btn--primary btn--sm header-book" href="/book/">Book Now</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>`;

export const footer = () => `
<footer class="site-footer">
  ${stripe()}
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      <a class="brand brand--footer" href="/">
        <img src="/assets/images/emblem-160.png" width="56" height="56" alt="" loading="lazy">
        <span class="brand__name">Mocksville <span>Barbershop</span></span>
      </a>
      <p>A family-friendly barbershop on Court Square in downtown Mocksville. Each barber books their own clients online.</p>
      <div class="social">
        <a href="${site.social.instagram}" ${NEW_TAB} aria-label="Mocksville Barbershop on Instagram (opens in a new tab)">${icon('instagram')}</a>
        <a href="${site.social.facebook}" ${NEW_TAB} aria-label="Mocksville Barbershop on Facebook (opens in a new tab)">${icon('facebook')}</a>
      </div>
    </div>

    <div>
      <h2 class="site-footer__heading">Visit</h2>
      <address>
        ${site.name}<br>
        ${site.address.street}<br>
        ${site.address.city}, ${site.address.state} ${site.address.zip}
      </address>
      <p class="site-footer__appt">By Appointment Only</p>
      <a class="link-arrow link-arrow--light" href="${esc(site.directionsUrl)}" ${NEW_TAB}>Google Maps directions ${icon('arrowRight')}${newTabNote}</a>
    </div>

    <div>
      <h2 class="site-footer__heading">Explore</h2>
      <ul class="site-footer__links">
        <li><a href="/">Home</a></li>
        <li><a href="/#barbers">Our Barbers</a></li>
        <li><a href="/#about">About</a></li>
        <li><a href="/book/">Book Now</a></li>
      </ul>
    </div>

    <div>
      <h2 class="site-footer__heading">Barbers</h2>
      <ul class="site-footer__barbers">
        ${barbers.map((b) => `<li><a href="/barbers/${b.slug}/">${b.name}</a>${b.phone ? `<a class="site-footer__tel" href="${tel(b.phone)}"><span class="sr-only">Call ${b.first} at </span>${b.phone}</a>` : ''}</li>`).join('')}
      </ul>
    </div>
  </div>
  <div class="container">
    <div class="site-footer__bottom">
      <p>© ${year} ${site.name}. All Rights Reserved.</p>
      <ul>
        <li><a href="/privacy/">Privacy Policy</a></li>
        <li><a href="/accessibility/">Accessibility</a></li>
      </ul>
    </div>
  </div>
</footer>`;

// ---------- full page layout ------------------------------------------------
export const layout = ({ path, title, description, body, active = '', schema = [], ogImage = site.ogImage, bodyClass = '', noindex = false, preload = '' }) => {
  const canonical = site.url + path;
  const ld = schema.length
    ? `<script type="application/ld+json">${JSON.stringify(schema.length === 1 ? schema[0] : schema).replace(/</g, '\\u003c')}</script>`
    : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#1a1714">

<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}${ogImage}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">

<link rel="icon" type="image/png" sizes="48x48" href="/assets/images/favicon-48.png">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&family=Barlow:ital,wght@0,400;0,500;0,600;1,400&family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..500&display=swap">
${preload}
<link rel="stylesheet" href="/assets/css/style.css">
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main">Skip to main content</a>
${header(active)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
};

// ---------- structured data -------------------------------------------------
export const businessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  '@id': `${site.url}/#business`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: `${site.url}/`,
  image: [`${site.url}${site.ogImage}`, `${site.url}/assets/images/hero-court-square.jpg`],
  logo: `${site.url}/assets/images/icon-256.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: site.address.country,
  },
  hasMap: site.directionsUrl,
  sameAs: Object.values(site.social),
  employee: barbers.map((b) => ({
    '@type': 'Person',
    name: b.name,
    jobTitle: b.title,
    telephone: b.phone ? `+1-${b.phone}` : undefined,
    url: `${site.url}/barbers/${b.slug}/`,
  })),
});
