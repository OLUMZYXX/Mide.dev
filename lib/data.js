// All portfolio content lives here and is bundled at build time.
// Nothing is fetched from a server, so every page renders instantly.

export const profile = {
  name: 'Olumide Akinwumi',
  role: 'Frontend & Mobile Engineer',
  location: 'Lagos, Nigeria',
  email: 'akinwumiolumide5@gmail.com',
  headline: 'Frontend & mobile engineer. I build web and mobile apps with React, Next.js and React Native.',
  intro:
    'Frontend and mobile engineer with nearly four years of experience building and shipping production apps. I work across the stack, from UI and mobile releases to the Node.js APIs behind them.',
  about: [
    'I studied Geology at the Federal University of Petroleum Resources, Effurun, but spent most of my time at university writing code. By the time I graduated in 2024 I had already built a full website for a photography studio, DG Studios, and was working as a frontend engineer at Orokolabs, where I built a real-time reporting dashboard and moved old codebases to React and Next.js, roughly halving page load times.',
    'At Cloovapay I was Lead Engineer from 2024 to 2026. I owned the mobile app and website from sign-up to App Store and Play Store release: OTP sign-in, identity checks, airtime and bill purchases, and keeping third-party integrations working when providers changed their APIs.',
    'I like owning a product end to end. FastByte is a good example: I built the storefront, the admin dashboard and the API behind it, and covered it with Jest and Playwright tests. On mobile I have taken Cross-Post and AutoSave from idea to TestFlight with React Native and Expo.',
    'Right now I am building Mealora, a food app for Nigeria, and looking for my next full-time or contract role.',
  ],
  facts: [
    { label: 'Based in', value: 'Lagos, Nigeria' },
    { label: 'Experience', value: 'Nearly 4 years' },
    { label: 'Focus', value: 'React, Next.js, React Native' },
    { label: 'Building', value: 'Mealora' },
    { label: 'Available for', value: 'Full-time & contract roles' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/OLUMZYXX' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akinwumi-olumide' },
    { label: 'X', href: 'https://x.com/olumzyrb' },
    { label: 'Instagram', href: 'https://instagram.com/olumzyxx' },
  ],
}

export const cvs = [
  { label: 'Frontend CV', note: 'React, Next.js, React Native', href: '/cv/Olumide-Akinwumi-Frontend-CV.pdf' },
  { label: 'Full-Stack CV', note: 'React, Next.js, Node.js', href: '/cv/Olumide-Akinwumi-FullStack-CV.pdf' },
  { label: 'Angular CV', note: 'Angular, React, TypeScript', href: '/cv/Olumide-Akinwumi-Angular-CV.pdf' },
]

export const experience = [
  {
    company: 'Cloovapay',
    org: 'Digital Pivot Ltd',
    role: 'Lead Engineer',
    period: '2024 – 2026',
    place: 'Lagos, Nigeria',
    points: [
      'Led development of the Cloovapay mobile app and website, from onboarding through to App Store and Play Store release.',
      'Built phone-number OTP sign-in end to end, comparing SMS providers for reliable delivery across Nigerian networks.',
      'Built identity-verification onboarding and in-app airtime, data and electricity purchases.',
      'Kept third-party integrations stable through provider API changes without disrupting users.',
    ],
  },
  {
    company: 'Orokolabs Limited',
    role: 'Frontend Engineer',
    period: 'Feb 2023 – Mar 2025',
    place: 'Remote',
    points: [
      'Built a real-time reporting dashboard with charts and data tables that became a core daily tool for client operations.',
      'Migrated legacy codebases to React and Next.js, roughly halving page load times.',
      'Restructured frontend data handling to cut redundant API requests and client-side processing.',
      'Implemented secure authentication flows: login, password reset and input validation.',
    ],
  },
]

export const education = [
  { title: 'B.Sc. Geology', place: 'Federal University of Petroleum Resources, Effurun (FUPRE)', period: '2024' },
  { title: 'National Youth Service Corps (NYSC)', place: 'Completed national service', period: 'Completed' },
]

export const skills = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js (App Router)', 'TypeScript', 'JavaScript (ES6+)', 'Angular', 'Tailwind CSS', 'ShadCN / Radix UI', 'Material UI', 'Framer Motion', 'TanStack Query', 'Zustand', 'React Hook Form', 'Zod', 'Axios'],
  },
  {
    group: 'Mobile',
    items: ['React Native', 'Expo', 'Expo Router', 'React Navigation', 'NativeWind', 'Reanimated & Gesture Handler', 'Push notifications', 'Maps (react-native-maps, Mapbox)', 'Sign in with Apple & OAuth', 'Biometric auth', 'In-app purchases (RevenueCat)', 'Native modules'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'MongoDB & Mongoose', 'Supabase (Postgres, Auth, Storage)', 'REST APIs', 'JWT & OAuth 2.0', 'Two-factor auth (TOTP)', 'Scheduled jobs (node-cron)', 'File uploads (Multer, Cloudinary)', 'Email (Nodemailer)', 'OpenAI API', 'Payment gateways (Flutterwave, Korapay)', 'API security (Helmet, rate limiting, input sanitising)'],
  },
  {
    group: 'Testing',
    items: ['Playwright (desktop & mobile end-to-end)', 'Jest', 'Supertest', 'React Native Testing Library', 'In-memory MongoDB for API tests'],
  },
  {
    group: 'CI/CD & deploy',
    items: ['GitHub Actions', 'Husky & lint-staged pre-commit checks', 'Vercel', 'Render', 'Railway', 'EAS Build & Submit', 'TestFlight & App Store Connect', 'Google Play', 'Over-the-air updates (EAS Update)'],
  },
  {
    group: 'Tools',
    items: ['Git & GitHub', 'ESLint', 'Prettier', 'Vite', 'Cloudinary', 'Supabase CLI', 'Xcode & iOS Simulator'],
  },
]

// shots.desktop / shots.mobile are real screenshots of each product's home page.
export const projects = [
  {
    slug: 'cloovapay',
    name: 'Cloovapay',
    kind: 'Mobile app & website',
    year: '2024 – 2026',
    status: 'Live on App Store & Google Play',
    role: 'Lead Engineer',
    summary:
      'A consumer payments app for Nigeria, live on the App Store and Google Play. I led development of the mobile app and the marketing website.',
    stack: ['React Native', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Express.js'],
    shots: { desktop: '/img/projects/cloovapay-home.jpg', mobile: '/img/projects/cloovapay-mobile.jpg' },
    highlights: [
      'Phone-number OTP sign-in, built end to end after comparing SMS providers for delivery across Nigerian networks.',
      'Identity-verification onboarding for new users.',
      'In-app airtime, data and electricity purchases.',
      'Website with a combined App Store / Google Play download flow.',
    ],
    links: [{ label: 'cloovapay.com', href: 'https://www.cloovapay.com' }],
  },
  {
    slug: 'mealora',
    name: 'Mealora',
    kind: 'iOS & Android app',
    year: '2026',
    status: 'In development',
    role: 'Design and development',
    summary:
      'A food app that answers "what should we eat today?" with meal picks for breakfast, lunch and dinner, recipes to cook, meal planning and nearby places to order from.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'NativeWind', 'Supabase', 'TanStack Query'],
    shots: { mobile: '/img/projects/mealora-home.jpg', tint: '#F3E9DD' },
    highlights: [
      'Home screen with time-of-day meal picks, a cook-or-order choice and a reminder for meal ideas at 8 am, 1 pm and 7 pm.',
      'Native iOS tab bar for Home, Cook, Discover, Plan and Search.',
      'Supabase for auth, database and storage, with types generated from the schema.',
      'Preferences (favourites, diets, allergies, budget) stored on the device so the app works before sign-up.',
    ],
    links: [],
  },
  {
    slug: 'crosspost',
    name: 'Cross-Post',
    kind: 'iOS app, API & website',
    year: '2025 – Present',
    status: 'Live',
    role: 'Solo engineer',
    summary:
      'Write one post and publish it to Instagram, TikTok, X, Facebook, LinkedIn, YouTube, Reddit and Telegram from a single compose screen.',
    stack: ['React Native', 'Expo', 'Node.js', 'Express.js', 'OAuth 2.0', 'Next.js'],
    shots: { desktop: '/img/projects/crosspost-home.jpg', mobile: '/img/projects/crosspost-mobile.jpg' },
    gallery: [
      { src: '/img/projects/crosspost-compose.jpg', alt: 'Compose screen', w: 461, h: 1000 },
      { src: '/img/projects/crosspost-schedule.jpg', alt: 'Scheduling screen', w: 461, h: 1000 },
      { src: '/img/projects/crosspost-connect.jpg', alt: 'Connect accounts screen', w: 461, h: 1000 },
    ],
    highlights: [
      'Compose once with platform selection, per-platform previews and live character counts.',
      'Captions tailored to each network with AI.',
      'OAuth backend with per-account tokens and an adapter for each network’s API rules.',
      'Job queue for scheduled posts, and the marketing site at cross-post.xyz.',
    ],
    links: [
      { label: 'cross-post.xyz', href: 'https://www.cross-post.xyz' },
      { label: 'GitHub', href: 'https://github.com/OLUMZYXX/cross-post' },
    ],
  },
  {
    slug: 'fastbyte',
    name: 'FastByte',
    kind: 'E-commerce website',
    year: '2024 – 2026',
    status: 'Live',
    role: 'Full-stack engineer',
    summary:
      'An online gift delivery store that ships to 150+ countries, with same-day delivery in some locations. Next.js storefront and admin, backed by an Express and MongoDB API.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary'],
    shots: { desktop: '/img/projects/fastbyte-home.jpg', mobile: '/img/projects/fastbyte-mobile.jpg' },
    highlights: [
      'Product catalogue with search, filters, categories and same-day delivery listings.',
      'Multi-currency checkout and a delivery-country picker.',
      'Admin dashboard and APIs for orders, inventory and shipment tracking.',
      'Jest API tests and Playwright browser tests on desktop and mobile.',
    ],
    links: [{ label: 'fastbyte.shop', href: 'https://www.fastbyte.shop' }],
  },
  {
    slug: 'autosave',
    name: 'AutoSave',
    kind: 'Mobile app & API',
    year: '2026',
    status: 'TestFlight',
    role: 'Mobile engineer',
    summary:
      'For people who sell on WhatsApp: when a new number messages you, AutoSave saves it to your contacts with a name format you choose and syncs it to Google Contacts.',
    stack: ['React Native', 'Expo', 'Native modules', 'Node.js', 'Express.js', 'Supabase'],
    shots: { phones: ['/img/projects/autosave-1-insights.jpg', '/img/projects/autosave-2-contacts.jpg'], tint: '#0E2A1B' },
    gallery: [
      { src: '/img/projects/autosave-1-insights.jpg', alt: 'Insights screen', w: 508, h: 1100 },
      { src: '/img/projects/autosave-2-contacts.jpg', alt: 'Saved contacts screen', w: 508, h: 1100 },
      { src: '/img/projects/autosave-5-sync.jpg', alt: 'Google sync screen', w: 508, h: 1100 },
    ],
    highlights: [
      'Native notification listener that detects messages from unsaved numbers and saves the contact on the device.',
      'Name templates with a prefix and counter (Lead_001, Lead_002, …).',
      'Insights screen with contacts saved, new this week and a saved-per-day chart.',
      'Biometric lock, over-the-air updates and TestFlight builds for testers.',
    ],
    links: [],
  },
  {
    slug: 'dg-studios',
    name: 'DG Studios',
    kind: 'Photography studio website',
    year: '2022',
    status: 'Live',
    role: 'Full-stack developer',
    summary:
      'Website for a photography studio: portfolio gallery, blog, services and session booking, with an admin for managing photos.',
    stack: ['Next.js', 'Express.js', 'MongoDB', 'Cloudinary'],
    shots: { desktop: '/img/projects/dgstudios-home.jpg', mobile: '/img/projects/dgstudios-mobile.jpg' },
    highlights: [
      'Full-screen hero slider and a gallery filtered by category.',
      'Admin for image uploads, drag-and-drop ordering and bulk management, with images served through Cloudinary.',
      'Instagram feed integration.',
      'Built with attention to SEO, accessibility and page speed.',
    ],
    links: [{ label: 'dgstudios.site', href: 'https://www.dgstudios.site' }],
  },
]

export const otherProjects = [
  { name: 'Car Rentals', note: 'Car rental site with a separate client and server', stack: 'React, Node.js', href: 'https://github.com/OLUMZYXX/CarRentals' },
  { name: 'Wizzy Shopping', note: 'Shopping storefront', stack: 'React, TypeScript', href: 'https://github.com/OLUMZYXX/wizzy-shopping' },
]
