// Every page on the site. Each export returns { path, file, html }.
import { site, barbers } from './config.mjs';
import {
  layout, barberCard, barberPhoto, bookButton, phoneLink, directionsButton,
  icon, eyebrow, esc, tel, fullAddress, businessSchema,
  isBookable, bookableBarbers, notAcceptingBadge,
} from './components.mjs';

// Only barbers taking new clients are suggested in "Pick ___" copy.
const names = bookableBarbers().map((b) => b.first);
const nameList = names.length > 2 ? `${names.slice(0, -1).join(', ')}, or ${names.at(-1)}` : names.join(' or ');

// ---------- shared sections -------------------------------------------------
const howItWorks = (headingTag = 'h2') => `
<section class="section section--cream" id="how-it-works" aria-labelledby="how-title">
  <div class="container">
    <div class="section-head section-head--center reveal">
      ${eyebrow('How It Works')}
      <${headingTag} class="section-title" id="how-title">Booking Is Easy</${headingTag}>
    </div>
    <ol class="steps">
      <li class="step reveal" style="--d:0ms">
        <span class="step__num" aria-hidden="true">01</span>
        <span class="step__icon">${icon('user')}</span>
        <h3>Choose Your Barber</h3>
        <p>Pick ${nameList} based on your preference.</p>
      </li>
      <li class="step reveal" style="--d:90ms">
        <span class="step__num" aria-hidden="true">02</span>
        <span class="step__icon">${icon('calendar')}</span>
        <h3>Book Online</h3>
        <p>Each barber has their own booking system. Select a convenient time directly through their booking page.</p>
      </li>
      <li class="step reveal" style="--d:180ms">
        <span class="step__num" aria-hidden="true">03</span>
        <span class="step__icon">${icon('chair')}</span>
        <h3>Come On In</h3>
        <p>Head to ${site.address.street} in downtown Mocksville at your scheduled appointment time.</p>
      </li>
    </ol>
  </div>
</section>`;

const ctaBand = ({ title = 'Ready for a Fresh Cut?', text = 'Choose your barber and book your next appointment online. We look forward to seeing you!', button = `<a class="btn btn--cream btn--lg" href="/#barbers">Choose Your Barber</a>` } = {}) => `
<section class="cta-band" aria-labelledby="cta-title">
  <div class="container cta-band__inner reveal">
    <img class="cta-band__emblem" src="/assets/images/emblem-160.png" width="72" height="72" alt="" loading="lazy">
    <h2 class="cta-band__title" id="cta-title">${title}</h2>
    <p>${text}</p>
    ${button}
  </div>
</section>`;

const pageHero = ({ kicker, title, text = '' }) => `
<section class="page-hero">
  <div class="container page-hero__inner">
    ${eyebrow(kicker, 'eyebrow--light')}
    <h1 class="page-hero__title">${title}</h1>
    ${text ? `<p class="page-hero__text">${text}</p>` : ''}
  </div>
</section>`;

// ---------- HOME ------------------------------------------------------------
export const home = () => {
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <picture class="hero__bg">
    <source media="(max-width: 900px)" srcset="/assets/images/hero-court-square-1000.jpg">
    <img src="/assets/images/hero-court-square.jpg" width="1800" height="1013" alt="" fetchpriority="high" decoding="async">
  </picture>
  <div class="container hero__inner">
    <div class="hero__content">
      <p class="hero__location">${icon('pin')} ${site.address.street} · ${site.address.city}, ${site.address.state}</p>
      <h1 class="hero__title" id="hero-title">Mocksville Barbershop</h1>
      <p class="hero__tagline">${site.tagline}</p>
      <p class="hero__text">Located in the heart of downtown Mocksville, Mocksville Barbershop offers personalized barbering services in a relaxed, welcoming environment. Choose your barber and book your next appointment online.</p>
      <div class="hero__actions">
        <a class="btn btn--outline-light btn--lg" href="#barbers">Meet Our Barbers</a>
        <a class="btn btn--primary btn--lg" href="/book/">Book an Appointment</a>
      </div>
    </div>
  </div>
  <p class="hero__badge"><span>By Appointment Only</span></p>
</section>

<section class="section section--cream appt" id="appointments" aria-labelledby="appt-title">
  <div class="container appt__grid">
    <div class="appt__intro reveal">
      ${eyebrow('How We Work')}
      <h2 class="section-title" id="appt-title">By Appointment Only</h2>
      <p class="lede">Every barber manages their own appointments, making it easy to choose the barber you prefer and find a time that works for your schedule.</p>
      <a class="btn btn--dark" href="#barbers">Choose Your Barber</a>
    </div>
    <ul class="features">
      <li class="feature reveal" style="--d:0ms">
        <span class="feature__icon">${icon('calendar')}</span>
        <div><h3>Book Online</h3><p>Schedule directly with your preferred barber.</p></div>
      </li>
      <li class="feature reveal" style="--d:90ms">
        <span class="feature__icon">${icon('scissors')}</span>
        <div><h3>Personalized Service</h3><p>Every barber maintains their own appointment schedule.</p></div>
      </li>
      <li class="feature reveal" style="--d:180ms">
        <span class="feature__icon">${icon('pin')}</span>
        <div><h3>Convenient Location</h3><p>Located right on Court Square in downtown Mocksville.</p><p class="feature__address">${site.address.street}, ${site.address.city}, ${site.address.state}</p></div>
      </li>
    </ul>
  </div>
</section>

<section class="section section--dark" id="barbers" aria-labelledby="barbers-title">
  <div class="container">
    <div class="section-head section-head--center reveal">
      ${eyebrow('Our Barbers', 'eyebrow--light')}
      <h2 class="section-title" id="barbers-title">Meet Your Barbers</h2>
      <p class="lede">Together, our barbers bring ${site.combinedExperience}. Choose your barber and book your next appointment directly with them.</p>
    </div>
    <div class="barber-grid">
      ${barbers.map(barberCard).join('')}
    </div>
  </div>
</section>

<section class="section section--paper" id="about" aria-labelledby="about-title">
  <div class="container about__grid">
    <div class="about__media reveal">
      <picture>
        <source media="(max-width: 700px)" srcset="/assets/images/storefront-700.jpg">
        <img class="about__photo" src="/assets/images/storefront.jpg" width="1200" height="675" alt="The front door of Mocksville Barbershop with its barber pole and red awning" loading="lazy" decoding="async">
      </picture>
      <img class="about__inset" src="/assets/images/haircut.jpg" width="800" height="450" alt="A barber trimming a client's hair with clippers and a comb" loading="lazy" decoding="async">
    </div>
    <div class="about__content reveal" style="--d:90ms">
      ${eyebrow('Welcome')}
      <h2 class="section-title" id="about-title">Make Mocksville Barbershop Your Barbershop</h2>
      <p>Mocksville Barbershop is a family-friendly barbershop located on Court Square in downtown Mocksville, North Carolina. We believe in providing personalized service in a comfortable, welcoming environment. Our barbers take pride in their craft and enjoy building lasting relationships with the people they serve.</p>
      <ul class="checklist">
        <li>${icon('check')}Personalized barbering services</li>
        <li>${icon('check')}Local barbers with ${site.combinedExperience}</li>
        <li>${icon('check')}Relaxed, stress-free environment</li>
        <li>${icon('check')}Convenient downtown Mocksville location</li>
        <li>${icon('check')}Appointment-only service</li>
      </ul>
      <a class="btn btn--dark" href="#barbers">Meet the Barbers</a>
    </div>
  </div>
</section>

${howItWorks()}

<section class="section section--paper" id="visit" aria-labelledby="visit-title">
  <div class="container visit__grid">
    <div class="visit__info reveal">
      ${eyebrow('Visit Us')}
      <h2 class="section-title" id="visit-title">Visit Us on Court Square</h2>
      <address class="visit__address">
        <strong>${site.name}</strong>
        ${site.address.street}<br>
        ${site.address.city}, ${site.address.state} ${site.address.zip}
      </address>
      <p>Conveniently located in downtown Mocksville, North Carolina.</p>
      <p class="notice">${icon('calendar')}<span><strong>Appointments are required.</strong> Book online with your barber, or call your barber directly. Each barber sets their own schedule.</span></p>
      <div class="btn-row">
        ${directionsButton('btn btn--primary')}
        <a class="btn btn--outline-dark" href="#barbers">Choose Your Barber</a>
      </div>
    </div>
    <div class="visit__map reveal" style="--d:90ms">
      <iframe src="${esc(site.mapEmbedUrl)}" title="Map showing Mocksville Barbershop at ${fullAddress}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>

${ctaBand({ button: '<a class="btn btn--cream btn--lg" href="#barbers">Choose Your Barber</a>' })}
`;
  return {
    file: 'index.html',
    path: '/',
    html: layout({
      path: '/',
      active: 'home',
      title: 'Mocksville Barbershop | Family-Friendly Barbershop on Court Square, Mocksville NC',
      description: site.description,
      bodyClass: 'page-home',
      preload: '<link rel="preload" as="image" href="/assets/images/hero-court-square.jpg" media="(min-width: 901px)" fetchpriority="high"><link rel="preload" as="image" href="/assets/images/hero-court-square-1000.jpg" media="(max-width: 900px)" fetchpriority="high">',
      schema: [businessSchema(), { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: `${site.url}/` }],
      body,
    }),
  };
};

// ---------- BARBER PROFILE PAGES -------------------------------------------
export const barberPage = (b) => {
  const others = barbers.filter((o) => o.slug !== b.slug);
  const bookable = isBookable(b);
  const open = bookableBarbers().filter((o) => o.slug !== b.slug); // barbers taking new clients
  const path = `/barbers/${b.slug}/`;
  const body = `
<section class="profile-hero">
  <div class="container">
    <a class="back-link" href="/#barbers">${icon('arrowLeft')} All Barbers</a>
    <div class="profile-hero__grid">
      <div class="profile-hero__photo">${barberPhoto(b, { eager: true, sizes: '(min-width: 900px) 420px, 90vw' })}</div>
      <div class="profile-hero__content">
        ${eyebrow(b.title, 'eyebrow--light')}
        <h1 class="profile-hero__name">${b.name}</h1>
        ${b.credential ? `<p class="profile-hero__credential">${b.credential}</p>` : ''}
        ${b.summary ? `<p class="profile-hero__summary">${b.summary}</p>` : ''}
        ${bookable ? '' : notAcceptingBadge('not-accepting--lg')}
        <div class="btn-row">
          ${bookButton(b, { cls: 'btn btn--primary btn--lg' })}
          ${b.phone ? `<a class="btn btn--outline-light btn--lg" href="${tel(b.phone)}">${icon('phone')}Call ${b.phone}</a>` : ''}
        </div>
        <p class="profile-hero__platform">${bookable
          ? `Books online through ${b.booking.platform} · By appointment only`
          : `New clients: ${open.map((o) => `<a href="/barbers/${o.slug}/">meet ${o.first}</a>`).join(' or ')}, who are welcoming new customers.`}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="bio-title">
  <div class="container profile__grid">
    <div class="profile__bio reveal">
      ${eyebrow(`Meet ${b.first}`)}
      <h2 class="section-title" id="bio-title">About ${b.first}</h2>
      ${b.bioIntro ? `<p class="profile__intro">${b.bioIntro}</p>` : ''}
      ${b.bio.map((p) => `<p>${p}</p>`).join('\n      ')}
    </div>
    <aside class="profile__card reveal" style="--d:90ms" aria-label="${b.first} at a glance">
      ${b.specialties?.length ? `<h3>${b.specialtiesLabel}</h3>
      <ul class="checklist checklist--compact">
        ${b.specialties.map((s) => `<li>${icon('check')}${s}</li>`).join('')}
      </ul>` : `<h3>Contact ${b.first}</h3>`}
      <dl class="profile__facts">
        ${b.phone ? `<div><dt>Phone</dt><dd>${phoneLink(b)}</dd></div>` : ''}
        <div><dt>Booking</dt><dd>${bookable ? `Online through ${b.booking.platform}` : 'Not currently accepting new clients'}</dd></div>
        <div><dt>Location</dt><dd>${site.address.street}<br>${site.address.city}, ${site.address.state} ${site.address.zip}</dd></div>
      </dl>
      ${bookButton(b, { cls: 'btn btn--primary btn--block' })}
      <div class="profile__links">
        ${directionsButton('link-arrow', 'Get directions')}
        ${b.googleUrl ? `<a class="link-arrow" href="${esc(b.googleUrl)}" target="_blank" rel="noopener">Find ${b.first} on Google${icon('external')}<span class="sr-only"> (opens in a new tab)</span></a>` : ''}
      </div>
    </aside>
  </div>
</section>

${bookable
  ? ctaBand({
      title: `Book With ${b.first}`,
      text: `Choose a time that works for you. ${b.first} manages ${b.pronoun} own schedule and clients.`,
      button: bookButton(b, { cls: 'btn btn--cream btn--lg', label: 'Book Now' }),
    })
  : ctaBand({
      title: 'New to Mocksville Barbershop?',
      text: `${open.map((o) => o.first).join(' and ')} ${open.length > 1 ? 'are' : 'is'} welcoming new clients. Book your next appointment online.`,
      button: `<div class="btn-row btn-row--center">${open.map((o) => bookButton(o, { cls: 'btn btn--cream btn--lg' })).join('')}</div>`,
    })}

<section class="section section--cream" aria-labelledby="others-title">
  <div class="container">
    <div class="section-head section-head--center reveal">
      ${eyebrow('Our Barbers')}
      <h2 class="section-title" id="others-title">Looking for another barber?</h2>
      <p class="lede">Meet the rest of the barbers at Mocksville Barbershop.</p>
    </div>
    <div class="mini-grid">
      ${others.map((o, i) => `
      <a class="mini-card reveal" style="--d:${i * 90}ms" href="/barbers/${o.slug}/">
        <span class="mini-card__photo">${barberPhoto(o, { sizes: '96px' })}</span>
        <span class="mini-card__text"><span class="mini-card__title">${o.title}</span><span class="mini-card__name">${o.name}</span><span class="mini-card__more">View profile ${icon('arrowRight')}</span></span>
      </a>`).join('')}
    </div>
    <p class="center"><a class="link-arrow" href="/#barbers">See all barbers ${icon('arrowRight')}</a></p>
  </div>
</section>`;

  return {
    file: `barbers/${b.slug}/index.html`,
    path,
    html: layout({
      path,
      active: 'barbers',
      title: `${b.name}, ${b.title} | Mocksville Barbershop`,
      description: bookable
        ? `Book with ${b.name}, barber at Mocksville Barbershop on Court Square in downtown Mocksville, NC. Book online by appointment.`
        : `${b.name}, ${b.title} of Mocksville Barbershop on Court Square in downtown Mocksville, NC. Not currently accepting new clients.`,
      ogImage: b.photo || site.ogImage,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: b.name,
          jobTitle: b.title,
          telephone: b.phone ? `+1-${b.phone}` : undefined,
          image: b.photo ? site.url + b.photo : undefined,
          url: site.url + path,
          worksFor: { '@id': `${site.url}/#business`, '@type': 'HairSalon', name: site.name },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Our Barbers', item: `${site.url}/#barbers` },
            { '@type': 'ListItem', position: 3, name: b.name, item: site.url + path },
          ],
        },
      ],
      body,
    }),
  };
};

// ---------- BOOK -----------------------------------------------------------
export const book = () => {
  const body = `
${pageHero({
  kicker: 'Book an Appointment',
  title: 'Choose Your Barber',
  text: 'Every barber manages their own schedule. Pick your barber below to book directly through their online booking page, or give them a call.',
})}
<section class="section section--paper section--tight-top">
  <div class="container">
    <ul class="book-list">
      ${barbers.map((b, i) => `
      <li class="book-row reveal" style="--d:${i * 90}ms">
        <a class="book-row__photo" href="/barbers/${b.slug}/" tabindex="-1" aria-hidden="true">${barberPhoto(b, { sizes: '140px' })}</a>
        <div class="book-row__info">
          ${eyebrow(b.title)}
          <h2 class="book-row__name"><a href="/barbers/${b.slug}/">${b.name}</a></h2>
          <p class="book-row__meta">${isBookable(b) ? `Books online through ${b.booking.platform}` : 'Not currently accepting new clients'}</p>
        </div>
        <div class="book-row__actions">
          ${bookButton(b)}
          ${phoneLink(b)}
        </div>
      </li>`).join('')}
    </ul>
    <p class="notice notice--center">${icon('pin')}<span><strong>By appointment only</strong> · ${fullAddress} · <a href="${esc(site.directionsUrl)}" target="_blank" rel="noopener">Get directions<span class="sr-only"> (opens in a new tab)</span></a></span></p>
  </div>
</section>
${howItWorks()}`;
  return {
    file: 'book/index.html',
    path: '/book/',
    html: layout({
      path: '/book/',
      active: 'book',
      title: 'Book an Appointment | Mocksville Barbershop',
      description: `Book an appointment at Mocksville Barbershop in downtown Mocksville, NC. Choose ${nameList} and book online directly with your barber.`,
      body,
    }),
  };
};

// ---------- LEGAL ------------------------------------------------------------
const prosePage = ({ file, path, kicker, title, description, content }) => ({
  file,
  path,
  html: layout({
    path,
    title: `${title} | Mocksville Barbershop`,
    description,
    body: `${pageHero({ kicker, title })}
<section class="section section--paper section--tight-top">
  <div class="container prose">${content}</div>
</section>`,
  }),
});

// General questions / problems go to the shop contact only (set in config.mjs).
const shopContact = `${site.contact.name} (${site.contact.role}) at <a href="${tel(site.contact.phone)}">${site.contact.phone}</a>`;

export const privacy = () => prosePage({
  file: 'privacy/index.html',
  path: '/privacy/',
  kicker: 'Legal',
  title: 'Privacy Policy',
  description: 'How the Mocksville Barbershop website handles your information.',
  content: `
<p class="prose__updated">Last updated December 2026</p>
<p>This policy explains what information the Mocksville Barbershop website collects, how it is used, and the choices you have.</p>
<h2>What we collect</h2>
<p>This website does not have accounts or contact forms, and we do not ask you to enter personal information here. Like most websites, our hosting provider keeps short-term technical logs (such as your IP address and browser type) for security and to keep the site running.</p>
<h2>Cookies and tracking</h2>
<p>This website does not use advertising or tracking cookies.</p>
<h2>Third-party services</h2>
<p>To display this site, your browser loads fonts from Google Fonts, and the map on our home page is provided by Google Maps. These services may receive basic technical information such as your IP address, under Google’s own privacy policy.</p>
<p>Our “Book” buttons take you to each barber’s online booking provider (such as Booksy or Square). Information you enter there is handled under that provider’s privacy policy. Links to social media and other websites are covered by those sites’ own policies.</p>
<h2>How we use and share information</h2>
<p>We do not sell or rent personal information. Any information we receive is used only to run this website and serve our clients.</p>
<h2>Children</h2>
<p>This website is not meant for children under 13, and we do not knowingly collect their information.</p>
<h2>Questions</h2>
<p>If you have questions about this policy, please call ${shopContact}.</p>
<p>${site.name}, ${fullAddress}</p>`,
});

export const accessibility = () => prosePage({
  file: 'accessibility/index.html',
  path: '/accessibility/',
  kicker: 'Our Commitment',
  title: 'Accessibility',
  description: 'Mocksville Barbershop wants everyone to be able to use this website.',
  content: `
<p>Mocksville Barbershop wants everyone to be able to use this website, including people who use screen readers, keyboards, magnification, or other assistive technology.</p>
<h2>What we do</h2>
<p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.</p>
<ul>
  <li>Pages work with a keyboard and include a “Skip to main content” link.</li>
  <li>Text has strong color contrast and can be zoomed without breaking the page.</li>
  <li>Photos include text descriptions.</li>
  <li>Phone numbers can be tapped to call.</li>
  <li>Animations are turned off if your device is set to reduce motion.</li>
</ul>
<h2>Known limits</h2>
<p>Some content comes from other services, such as our barbers’ online booking providers and Google Maps. We can’t fully control how accessible those are, but we’re happy to help you another way.</p>
<h2>Need help or found a problem?</h2>
<p>If anything on this site is hard to use, or you find a problem, please call ${shopContact}, and we’ll help you another way.</p>
<p class="prose__updated">Last reviewed December 2026</p>`,
});

// ---------- 404 ----------------------------------------------------------------
export const notFound = () => ({
  file: '404.html',
  path: '/404.html',
  html: layout({
    path: '/404.html',
    title: 'Page Not Found | Mocksville Barbershop',
    description: 'The page you were looking for could not be found.',
    noindex: true,
    body: `${pageHero({
      kicker: 'Page not found',
      title: 'Sorry, we couldn’t find that page.',
      text: 'It may have moved when we updated our website.',
    })}
<section class="section section--paper section--tight-top">
  <div class="container center">
    <div class="btn-row btn-row--center">
      <a class="btn btn--primary" href="/">Back to Home</a>
      <a class="btn btn--outline-dark" href="/book/">Book an Appointment</a>
    </div>
  </div>
</section>`,
  }),
});
