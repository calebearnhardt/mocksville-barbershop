// ============================================================================
//  MOCKSVILLE BARBERSHOP — SITE CONFIGURATION
//  This is the ONE file to edit when business details change.
//  After editing, run:  node build.mjs   (Netlify also runs it on deploy)
// ============================================================================

export const site = {
  name: 'Mocksville Barbershop',
  url: 'https://mocksvillebarbershop.com', // no trailing slash
  tagline: 'A Family-Friendly Barbershop on Court Square',
  description:
    'Mocksville Barbershop is a family-friendly, appointment-only barbershop on Court Square in downtown Mocksville, NC. Choose your barber and book online.',

  address: {
    street: '68 Court Square',
    city: 'Mocksville',
    state: 'NC',
    zip: '27028',
    country: 'US',
  },

  // "Get Directions" button
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mocksville+Barbershop+68+Court+Square+Mocksville+NC+27028',
  // Embedded map in the "Visit Us" section (no API key needed)
  mapEmbedUrl:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sMocksville+Barbershop,+68+Court+Square,+Mocksville,+NC+27028',

  social: {
    instagram: 'https://instagram.com/mocksvillebarbershop',
    facebook: 'https://www.facebook.com/mocksvillebarbershop',
  },

  ogImage: '/assets/images/og-image.jpg',

  // The ONE person listed for general questions, website problems, and
  // accessibility help (Privacy & Accessibility pages). Not a booking contact.
  contact: {
    name: 'Todd Earnhardt',
    role: 'Owner',
    phone: '336-469-6401',
  },
};

// ----------------------------------------------------------------------------
//  BARBERS
//  - Order here = order on the website.
//  - To change a photo: drop a new image in public/assets/images/barbers/
//    (portrait, 4:5 ratio, e.g. 800x1000) and update `photo` / `photoSmall`.
//  - `booking.url` is where every "Book with ___" button goes.
//  - `acceptingNewClients: false` hides that barber's booking buttons and shows
//    "Not currently accepting new clients" instead.
// ----------------------------------------------------------------------------

export const barbers = [
  {
    slug: 'amanda-dwiggins',
    name: 'Amanda Dwiggins',
    first: 'Amanda',
    pronoun: 'her',
    title: 'Barber · 13 Years of Experience',
    credential: '13 years of experience · Davie County native',
    phone: '336-930-3286',
    booking: {
      url: 'https://booksy.com/en-us/841410_amanda-mocksville-barbershop_hair-salon_26646_mocksville',
      platform: 'Booksy',
    },
    googleUrl: 'https://maps.google.com/?cid=17655613191674071996',
    photo: '/assets/images/barbers/amanda.jpg',
    photoSmall: '/assets/images/barbers/amanda-500.jpg',
    photoPosition: '50% 15%',
    photoAlt: 'Amanda Dwiggins, barber at Mocksville Barbershop',
    summary:
      'Amanda was born and raised in Davie County and has been cutting hair for 13 years. She is passionate about providing quality haircuts and takes pride in attention to detail, consistency, and creating a welcoming experience for every client.',
    bioIntro: 'In her own words',
    bio: [
      'Hi, I’m Amanda Dwiggins. I was born and raised in Davie County, and I’ve been cutting hair for 13 years. I’m deeply passionate about the quality of every cut I give.',
      'There’s something about a clean, quality cut that builds confidence, and I take real pride in delivering that to every client who sits in my chair.',
      'Now working at Mocksville Barbershop, I’m building my clientele and would love to have you as a client. If you’re looking for someone committed to detail and consistency, with good energy in the chair, book your next appointment with me.',
    ],
    specialtiesLabel: 'Highlights',
    specialties: ['13 years of experience', 'Detail & consistency', 'Davie County native'],
  },
  {
    slug: 'jody-blackwelder',
    name: 'Jody Blackwelder',
    first: 'Jody',
    pronoun: 'his',
    title: 'Barber Since 1996',
    credential: 'Barbering since 1996 · At Mocksville Barbershop since 2016',
    phone: '336-757-6571',
    booking: {
      url: 'https://square.site/book/QGKY07JND2SPG/jody-blackwelder-mocksville-barbershop-mocksville-nc',
      platform: 'Square',
    },
    googleUrl: 'https://maps.google.com/?cid=17802461490941482640',
    photo: '/assets/images/barbers/jody.jpg',
    photoSmall: '/assets/images/barbers/jody-500.jpg',
    photoPosition: '50% 30%',
    photoAlt: 'Jody Blackwelder, barber at Mocksville Barbershop',
    summary:
      'Jody has been a barber since 1996 and joined Mocksville Barbershop in 2016. He learned the craft alongside his father and enjoys serving the local community. Jody is passionate about the outdoors, local history, faith, and building relationships with his clients.',
    bioIntro: 'In his own words',
    bio: [
      'I have been a barber since 1996, a craft I learned alongside my father, William (WH) Blackwelder, at Reynolda Manor Barbershop. Since joining Mocksville Barbershop in 2016, I’ve enjoyed serving this community both behind the chair and beyond it.',
      'Outside of the shop, I am an avid outdoorsman and a person of deep faith. I’m the founder of G7Life.com, where I host a podcast focused on faith in action, and I’m passionate about the outdoor lifestyle through GEN7 Outdoors and Outdoor Crusade.',
      'Whether we’re talking about local history, the best hunting spots, or sharing a word of encouragement, I look forward to being your personal barber.',
    ],
    specialtiesLabel: 'In the chair',
    specialties: ['Barbering since 1996', 'Classic cuts', 'Good conversation'],
  },
  {
    slug: 'todd-earnhardt',
    name: 'Todd Earnhardt',
    first: 'Todd',
    pronoun: 'his',
    title: 'Owner & Master Barber',
    credential: 'Over a decade as owner · Business cuts, flat tops & fades',
    phone: '336-469-6401',
    // Set to true to bring back Todd's "Book with Todd" buttons.
    acceptingNewClients: false,
    booking: {
      url: 'https://mocksvillebarbershop.booksy.com/',
      platform: 'Booksy',
    },
    googleUrl: 'https://maps.google.com/?cid=13869989311549169651',
    photo: '/assets/images/barbers/todd.jpg',
    photoSmall: '/assets/images/barbers/todd-500.jpg',
    photoPosition: '50% 20%',
    photoAlt: 'Todd Earnhardt, owner and Master Barber, standing behind a barber chair at Mocksville Barbershop',
    summary:
      'Owner of Mocksville Barbershop, proudly serving the Mocksville community for over a decade.',
    bioIntro: 'A note from Todd',
    bio: [
      'My name is Todd Earnhardt, and I am the owner of Mocksville Barbershop, where I have proudly served the Mocksville community for over a decade.',
      'At this time, I am no longer accepting new clients so that I can continue focusing on my existing clientele. However, Mocksville Barbershop has two excellent barbers who are welcoming new customers. Together, they bring nearly 50 years of combined barbering experience and take great pride in providing quality haircuts and excellent customer service.',
      'If you’re new to our shop, I encourage you to check out their profiles and book your next appointment with either of them. We appreciate your interest in Mocksville Barbershop and look forward to seeing you!',
    ],
    // Earlier bio, kept for when Todd reopens his book:
    // 'For over a decade Todd Earnhardt has been the owner and a Master Barber at Mocksville Barbershop. Todd enjoys working with his clients to create unique looks that help them feel great.',
    // 'He specializes in any kind of haircut, from business cuts and flat tops to fades. Todd creates a relaxing, stress-free environment for his clients and looks forward to making you look and feel your best.',
    // 'When Todd isn’t working in the barbershop, he can be found spending time with his family, gardening, surf fishing along the North Carolina coast, or chasing whitetails in the Midwest.',
    specialtiesLabel: 'Specialties',
    specialties: ['Business cuts', 'Flat tops', 'Fades'],
  },
];
