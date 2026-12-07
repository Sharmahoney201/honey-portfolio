export const profile = {
  name: 'Honey Sharma',
  firstName: 'Honey',
  role: 'Software Engineer',
  title: 'Full-Stack Software Engineer (SDE 1)',
  company: 'Traffury',
  location: 'New Delhi, India',
  email: 'sharmahoney3039@gmail.com',
  phone: '+91 81303 97659',
  phoneHref: 'tel:+918130397659',
  github: 'https://github.com/Sharmahoney201',
  linkedin: 'https://www.linkedin.com/in/honey-sharma-14267b286',
  avatar: '/avatar.jpg',
  resume: '/Honey-Sharma-Resume.pdf',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

// Words wrapped in *stars* are highlighted in the accent serif font
export const statement =
  'From *API* to dashboard. Production systems that turn messy third-party data into *clear* numbers, real-time updates and decisions teams can *act* on.'

export const services = [
  {
    title: 'Full-Stack Development',
    desc: 'End-to-end web apps, from database schema to polished UI, built with MERN and Spring Boot for real production traffic.',
    tags: ['React / Next.js', 'Node & Express', 'Spring Boot'],
  },
  {
    title: 'API Integrations',
    desc: 'Connecting ad platforms, payment gateways and logistics partners into one reliable source of truth.',
    tags: ['Meta Marketing API', 'Razorpay & PayU', 'Shiprocket & iThink'],
  },
  {
    title: 'Real-Time & Automation',
    desc: 'Live updates and background jobs that keep data fresh without anyone having to press refresh.',
    tags: ['WebSockets / STOMP', 'Cron Syncs', 'Telegram Bots'],
  },
  {
    title: 'AI Features',
    desc: 'LLM-powered assistants and analysis that recommend actions, with guardrails so teams can trust them.',
    tags: ['Claude', 'GPT-4o', 'Pandas & NumPy'],
  },
]

export const stack = [
  'React.js', 'Node.js', 'Express.js', 'Next.js', 'Spring Boot', 'Java', 'JavaScript',
  'Python', 'SQL', 'MongoDB', 'MySQL', 'Redis', 'Tailwind CSS', 'WebSockets', 'JWT',
  'PM2', 'Nginx', 'Git', 'Postman',
]

// Grouped for the About section. Only tools that are actually used in your projects.
export const stackGroups = [
  { label: 'Frontend', items: ['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML & CSS'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'Python', 'JWT'] },
  { label: 'Data', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQL', 'Redis', 'Pandas', 'NumPy'] },
  { label: 'Real-time & automation', items: ['WebSockets / STOMP', 'Cron jobs', 'Telegram Bot API'] },
  { label: 'Integrations & AI', items: ['Meta Marketing API', 'Razorpay', 'PayU', 'Shiprocket', 'iThink', 'Claude', 'GPT-4o'] },
  { label: 'Tooling & deploy', items: ['Git', 'Postman', 'PM2', 'Nginx', 'Render', 'Vercel'] },
]

// group: 'ecommerce' | 'internal'
// link:  live URL (shows a "Visit site" button). Leave '' if there is none.
// image: optional screenshot in /public (e.g. '/projects/vedraha.jpg'), shown inside the card.
//        Only add it if the company allows it. Never copy their hero text or layout.
// to/suffix on a metric makes the number count up when it scrolls into view.
export const projects = [
  {
    group: 'ecommerce',
    title: 'Vedraha',
    subtitle: 'E-commerce platform',
    year: '2026',
    type: 'E-commerce',
    desc: 'MERN storefront with Razorpay payments, authentication, UTM tracking, abandoned-cart recovery and Shiprocket sync, deployed on PM2 and Nginx.',
    stack: ['MERN', 'Razorpay', 'Shiprocket', 'Nginx'],
    metrics: [
      { v: '2,800+', to: 2800, suffix: '+', l: 'orders in 5 months' },
      { v: 'Live', l: 'in production' },
    ],
    colors: ['#FFA766', '#2A1608'],
    link: 'https://vedraha.com/',
    image: '/vedraha.webp',
  },
  {
    group: 'ecommerce',
    title: 'WHOGAH',
    subtitle: 'Fashion e-commerce',
    year: '2026',
    type: 'E-commerce · AI',
    desc: 'Fashion store with PayU and COD checkout, a GPT-4o shopping chatbot, real-time cart updates over WebSockets, size analytics and inventory sync.',
    stack: ['MERN', 'PayU', 'GPT-4o', 'WebSockets'],
    metrics: [
      { v: '44', to: 44, l: 'products in the catalog' },
      { v: 'GPT-4o', l: 'shopping assistant' },
    ],
    colors: ['#F58AD6', '#2A0C22'],
    link: 'https://www.whogah.in/',
    image: '/whogah.webp',
  },
  {
    group: 'internal',
    title: 'Meta Analyzer',
    subtitle: 'Ads Command Center',
    year: '2026',
    type: 'Ad analytics',
    desc: 'Campaign analytics across 5 Meta ad accounts, with a net-profit engine (product, shipping, packaging, GST-inclusive spend and COD delivery rate) and Claude-powered, guardrail-checked recommendations.',
    stack: ['React', 'Node.js', 'MongoDB', 'Meta API', 'Claude'],
    metrics: [
      { v: '968', to: 968, l: 'campaigns, ad sets & ads' },
      { v: '11K+', to: 11, suffix: 'K+', l: 'orders attributed' },
    ],
    colors: ['#C6F432', '#1B2208'],
    link: '',
  },
  {
    group: 'internal',
    title: 'Profit & Shipment Tracker',
    subtitle: 'Internal P&L tool',
    year: '2026',
    type: 'Finance · Logistics',
    desc: 'Unifies Keitaro, CRM and iThink Logistics through automated cron syncs to calculate net profit from delivered orders, including shipping and RTO costs.',
    stack: ['MERN', 'Cron Jobs', 'Keitaro', 'iThink'],
    metrics: [
      { v: '3,200+', to: 3200, suffix: '+', l: 'sync runs, 99% success' },
      { v: '18K+', to: 18, suffix: 'K+', l: 'leads processed' },
    ],
    colors: ['#8FA8FF', '#10162E'],
    link: '',
  },
  {
    group: 'internal',
    title: 'Lead & Shipment CRM',
    subtitle: 'Internal tool + SaaS',
    year: '2026',
    type: 'CRM',
    desc: 'Full-stack CRM used internally and sold as a subscription product, with dialer integration and Shipway / iThink delivery tracking.',
    stack: ['MERN', 'Dialer', 'Shipway', 'iThink'],
    metrics: [
      { v: '540K+', to: 540, suffix: 'K+', l: 'leads managed' },
      { v: '90', to: 90, l: 'internal users' },
    ],
    colors: ['#5FE3C3', '#08231D'],
    link: '',
  },
  {
    group: 'internal',
    title: 'CPA Monitor',
    subtitle: 'Alerts & dashboard',
    year: '2026',
    type: 'Automation',
    desc: 'Checks campaign CPA every 30 minutes and alerts media buyers through a Telegram bot with polls, rate limits and timezone-aware cron, plus a React dashboard.',
    stack: ['Node.js', 'React', 'MongoDB', 'Telegram Bot'],
    metrics: [
      { v: '30 min', to: 30, suffix: ' min', l: 'check interval' },
      { v: 'Telegram', l: 'rate-limited alerts' },
    ],
    colors: ['#FFDB4D', '#262008'],
    link: '',
  },
]

// Personal and academic projects from GitHub
export const personal = [
  {
    title: 'Prescripto',
    desc: 'Doctor appointment booking with separate patient, doctor and admin portals, JWT auth, Cloudinary uploads and online payment. MCA final-year project.',
    stack: 'MERN · Vercel · Render · MongoDB Atlas',
    live: 'https://prescripto-doctor-appointment-booki-zeta.vercel.app',
    code: 'https://github.com/Sharmahoney201/Prescripto-Doctor-Appointment-Booking-System',
  },
  {
    title: 'BidBazaar',
    desc: 'Online auction platform with a built-in wallet, incremental bidding, automatic refunds for outbid users and buyer, vendor and admin dashboards.',
    stack: 'MERN · Cloudinary · JWT',
    live: 'https://bidbazaar.pages.dev',
    code: 'https://github.com/Sharmahoney201/BidBazaar',
  },
  {
    title: 'BookifyMe',
    desc: 'Book discovery app on the Google Books API with personal shelves, reading stats and light and dark themes.',
    stack: 'Java · Spring Boot · PostgreSQL · vanilla JS',
    live: 'https://bookifyme.onrender.com',
    code: 'https://github.com/Sharmahoney201/bookifyme',
  },
  {
    title: 'Real-Time Chat Application',
    desc: 'Multi-user chat over WebSocket (SockJS + STOMP) with a MySQL schema.',
    stack: 'Java · Spring Boot · React · WebSockets · MySQL',
    live: '',
    code: 'https://github.com/Sharmahoney201/Chat-Application',
  },
]

export const impact = [
  { to: 540, suffix: 'K+', label: 'Leads managed in the CRM' },
  { to: 11000, suffix: '+', label: 'Orders attributed to Meta campaigns' },
  { to: 2800, suffix: '+', label: 'Orders processed by Vedraha in 5 months' },
  { to: 99, suffix: '%', label: 'Success rate across 3,200+ cron syncs' },
]

export const experience = [
  {
    role: 'Software Engineer (SDE 1)',
    company: 'Traffury',
    period: 'Apr 2026 — Present',
    place: 'Dwarka, New Delhi',
    note: 'Promoted from Intern',
    points: [
      'Built Meta Analyzer, a campaign analytics platform tracking 968 campaigns, ad sets and ads across 5 ad accounts.',
      'Engineered a net-profit engine and integrated Claude + Pipeboard AI agents, generating 60+ recommendations across 36 campaigns.',
      'Shipped a Profit & Shipment Tracker and the Vedraha e-commerce platform (2,800+ orders in 5 months).',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Traffury',
    period: 'Feb 2026 — Apr 2026',
    place: 'Dwarka, New Delhi',
    points: [
      'Developed WHOGAH, a fashion e-commerce platform with a GPT-4o chatbot and real-time cart.',
      'Delivered a Lead & Shipment CRM (540,000+ leads, 90 users) and a CPA Monitor with Telegram alerts.',
      'Improved the reporting service and dashboard, and added partial payments.',
    ],
  },
]

export const education = [
  { label: 'Master’s', title: 'Master of Computer Applications (MCA)', place: 'CDAC, Noida', score: 'CGPA 8.5' },
  { label: 'Bachelor’s', title: 'Bachelor of Computer Applications (BCA)', place: 'IITM, Janakpuri', score: 'CGPA 9.5' },
  { label: 'School', title: 'Class XII & Class X', place: 'CBSE', score: '92% · 88%' },
]

export const certifications = [
  { title: 'Java J2EE Certification', by: 'Wipro TalentNext', note: '3 months' },
  { title: 'The Complete Guide to Spring 6 & Spring Boot 3', by: 'Educative', note: 'Course' },
  { title: 'Data Science Summer Training', by: 'Shapemyskills Pvt. Ltd. at IITM', note: '1 month' },
  { title: 'Technical Head', by: 'Debate & Literary Committee', note: 'Leadership' },
]