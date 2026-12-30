export const profile = {
  name: 'Ihoon Isaac',
  handle: 'IsaacIhoon-python',
  role: 'Web Developer & Software Engineer',
  location: 'Abuja, Nigeria · Remote (WAT)',
  availability: 'Open to frontend, web development & automation roles',
  email: 'Isaacihoon@gmail.com',
  phone: '+234 806 943 6267',
  whatsapp: 'https://wa.me/2348069436267',
  calendly: 'https://calendly.com/isaacihoon/executive-va-discovery',
  vaPortfolio: 'https://isaac-executive-portfolio.vercel.app',
  github: 'https://github.com/IsaacIhoon-python',
  linkedin: 'https://www.linkedin.com/in/ihoon-a-isaac',
  danovate: 'https://danovatesolutions.org/isaac-aondohemba-ihoon/',
  upwork: 'https://www.upwork.com/freelancers/~01c38988a8b4cf9de1?mp_source=share',
};

export const stackGroups = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'BACKEND & OOP',
    items: ['Python 3', 'C# / .NET 10', 'Node.js', 'REST APIs', 'SQL / MySQL', 'MongoDB'],
  },
  {
    id: 'tooling',
    label: 'WORKFLOW & CLOUD',
    items: ['Git / GitHub', 'Vite', 'Vercel', 'Netlify', 'Firebase', 'AWS', 'Zapier / Make'],
  },
];

export const projects = [
  {
    id: 'pica-employee-portal',
    index: '01',
    title: 'PICA Employee Portal',
    category: 'Web Apps',
    year: '2026',
    tagline: 'Expense voucher submission, tracking, and multi-status approval portal.',
    summary:
      'A responsive React + Vite single-page application allowing employees to submit Capital, Personnel, and Overhead vouchers while enabling reviewers to filter, inspect, and approve or reject requests.',
    image: 'assets/images/pica-portal.webp',
    alt: 'Modern corporate laptop displaying the PICA Employee Portal web application workspace',
    stack: ['React 18', 'Vite 8', 'React Router 7', 'Tailwind CSS', 'Context API'],
    repo: 'https://github.com/IsaacIhoon-python/pica-employee-portal',
    live: 'https://pica-employee-portal.vercel.app',
    problem:
      'Manual spreadsheet-based voucher tracking slows down internal approvals and makes it difficult to monitor pending vs. approved spend across departments.',
    solution:
      'Built a modular client-side portal with protected routing, shared AuthContext & VoucherContext backed by localStorage, status filtering, live search, dashboard KPIs, and an approval queue with reviewer attribution.',
    highlights: [
      'Removed 7,100+ accidentally tracked node_modules/dist files and hardened .gitignore.',
      'Fixed AuthContext login sync, duplicate AuthProvider mount, and missing /vouchers/create route.',
      'Added one-click Demo Workspace mode so reviewers can explore every screen instantly.',
      'Implemented mobile drawer navigation, table overflow handling, and salted SHA-256 demo hashing.',
    ],
    metrics: [
      { label: 'Core Flows', value: '6 pages' },
      { label: 'Production Bundle', value: '67 kB gzip' },
      { label: 'Build Time', value: '2.59s' },
    ],
  },
  {
    id: 'gracebridge-giving',
    index: '02',
    title: 'GraceBridge Giving',
    category: 'Web Apps',
    year: '2026',
    tagline: 'Church & community stewardship donation portal built with Next.js 16 and Stripe Checkout.',
    summary:
      'A calm, transparent online giving demo featuring fund designation across 5 ministries, one-time vs. monthly recurring gifts, exact Stripe processing-fee gross-up calculation, server-validated checkout, and verified receipt summaries.',
    image: 'assets/images/gracebridge-giving.webp',
    alt: 'Sunlit modern church sanctuary interior for GraceBridge Giving',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Stripe API'],
    repo: 'https://github.com/IsaacIhoon-python/Donation-Site',
    live: 'https://v0-donation-site-dun.vercel.app',
    problem:
      'Non-profit and church giving portals often feel cluttered or opaque, leaving donors unsure how fees and fund designations are tracked.',
    solution:
      'Engineered an editorial alabaster-and-forest giving experience backed by server-validated Next.js API routes (/api/checkout and /api/session) using Stripe Checkout in test mode with graceful local preview fallback.',
    highlights: [
      'Server-side amount ($1–$50,000), fund ID, and email validation before creating any Stripe session.',
      'Optional gross-up fee coverage toggle (2.9% + $0.30) ensuring 100% net gift reaches the chosen fund.',
      'Verified /thank-you receipt lookup retrieving non-sensitive session metadata directly from Stripe.',
    ],
    metrics: [
      { label: 'Funds Supported', value: '5 funds' },
      { label: 'Vulnerabilities', value: '0' },
      { label: 'Hosting', value: 'Vercel' },
    ],
  },
  {
    id: 'abuja-chamber',
    index: '03',
    title: 'Abuja Chamber of Commerce',
    category: 'Frontend',
    year: '2026',
    tagline: 'Multi-page civic & business directory built with semantic HTML, Grid/Flex, and Fetch API.',
    summary:
      'A responsive regional business chamber portal featuring a switchable Grid/List member directory, randomized gold/silver member spotlights, Abuja discovery cards, visit tracking, and membership onboarding.',
    image: 'assets/images/abuja-chamber.webp',
    alt: 'Aerial hero view of Abuja featured in the Abuja Chamber of Commerce web site',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'JSON Fetch API', 'localStorage'],
    repo: 'https://github.com/IsaacIhoon-python/wdd231',
    live: 'https://isaacihoon-python.github.io/wdd231/chamber/index.html',
    problem:
      'Local businesses need a fast, mobile-friendly digital directory to discover chamber members, regional highlights, and membership tiers without heavy frameworks.',
    solution:
      'Engineered a zero-dependency multi-page site using responsive CSS Grid, JSON-driven member rendering, Fisher-Yates spotlight rotation, and client-side form confirmation summaries.',
    highlights: [
      'Fixed an undefined weather description crash and removed hardcoded OpenWeatherMap credentials.',
      'Eliminated a DOM XSS risk on thankyou.html by rendering query params with safe textContent nodes.',
      'Added HTTP error handling, aria-expanded nav toggles, rel="noopener noreferrer", and safe DOM rendering in course.js.',
    ],
    subRepos: [
      { label: 'Chamber Home (Live)', url: 'https://isaacihoon-python.github.io/wdd231/chamber/index.html' },
      { label: 'Member Directory (Live)', url: 'https://isaacihoon-python.github.io/wdd231/chamber/directory.html' },
      { label: 'Discover Abuja (Live)', url: 'https://isaacihoon-python.github.io/wdd231/chamber/discover.html' },
      { label: 'Join Chamber Form (Live)', url: 'https://isaacihoon-python.github.io/wdd231/chamber/join.html' },
      { label: 'Latter-day Prophets (Live)', url: 'https://isaacihoon-python.github.io/wdd231/prophets.html' },
      { label: 'WDD 231 Home (Live)', url: 'https://isaacihoon-python.github.io/wdd231/' },
    ],
    metrics: [
      { label: 'Dependencies', value: '0' },
      { label: 'Pages', value: '6 live' },
      { label: 'Hosting', value: 'GitHub Pages' },
    ],
  },
  {
    id: 'abuja-dining-guide',
    index: '04',
    title: 'Abuja Restaurant Guide',
    category: 'Web Apps',
    year: '2026',
    tagline: 'ES-module food discovery app with filtering, accessible dialog modals, and theme persistence.',
    summary:
      'Capstone frontend web application (WDD 231 Final Project) helping users explore Abuja dining spots by category, toggle Grid/List views, inspect dishes in native <dialog> modals, and submit new suggestions.',
    image: 'assets/images/abuja-dining.webp',
    alt: 'Abuja Restaurant Guide dining photography',
    stack: ['HTML5', 'CSS3', 'ES Modules', 'Native Dialog API', 'localStorage'],
    repo: 'https://github.com/IsaacIhoon-python/wdd231/tree/main/final-project',
    live: 'https://isaacihoon-python.github.io/wdd231/final-project/index.html',
    problem:
      'Diners searching across Abuja often bounce between fragmented social pages with no unified price, location, or category filtering.',
    solution:
      'Separated concerns into modular ES scripts (api.js, ui.js, storage.js, main.js) backed by structured JSON data, accessible modals, persistent theme preferences, and validated form submissions.',
    highlights: [
      'Fixed repeated modal backdrop listener attachment and added null guards across all DOM queries.',
      'Eliminated DOM XSS on form-action.html by replacing innerHTML interpolation with DOM APIs.',
      'Added rel="noopener noreferrer" across all external links and verified zero broken local references.',
    ],
    subRepos: [
      { label: 'Home & Spotlights (Live)', url: 'https://isaacihoon-python.github.io/wdd231/final-project/index.html' },
      { label: 'Browse Restaurants (Live)', url: 'https://isaacihoon-python.github.io/wdd231/final-project/browse.html' },
      { label: 'About & Suggest Form (Live)', url: 'https://isaacihoon-python.github.io/wdd231/final-project/about.html' },
      { label: 'Walkthrough Video (Loom)', url: 'https://www.loom.com/share/3f62096374bd4db18b574e003036cb48' },
    ],
    metrics: [
      { label: 'Architecture', value: '6 ES Modules' },
      { label: 'Broken Links', value: '0' },
      { label: 'Lighthouse Ready', value: 'Static WebP' },
    ],
  },
  {
    id: 'cse210-oop-suite',
    index: '05',
    title: 'C# OOP Engineering Suite',
    category: 'C# / OOP',
    year: '2026',
    tagline: '17 .NET 10 console applications demonstrating encapsulation, abstraction, inheritance, and polymorphism.',
    summary:
      'Comprehensive software engineering coursework spanning Journal persistence, ScriptureMemorizer, OnlineOrdering domain modeling, Mindfulness activities, EternalQuest goal tracking, and ExerciseTracking.',
    image: 'assets/images/csharp-oop.webp',
    alt: 'Interlocked dark anodized aluminum modular blocks symbolizing C# object-oriented architecture',
    stack: ['C#', '.NET 10', 'OOP Design', 'File I/O', 'CLI'],
    repo: 'https://github.com/IsaacIhoon-python/cse210-projects',
    live: null,
    problem:
      'Reliable business software depends on clean domain boundaries, predictable state transitions, and defensive input/file handling.',
    solution:
      'Built modular class hierarchies with abstract base classes, polymorphic method overrides, encapsulated fields, and robust console workflows across 7 progressive weekly modules.',
    highlights: [
      'Fixed Fraction.GetTop() returning _bottom, ChecklistGoal duplicate bonus, and Exercise2 grading 100 as A-.',
      'Fixed Exercise4 empty-list crash, ScriptureMemorizer re-hiding hidden words, and Journal false load success.',
      'Replaced unsafe int.Parse calls across week01, Mindfulness, and EternalQuest with TryParse validation.',
    ],
    subRepos: [
      { label: 'EternalQuest (Week 06)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week06/EternalQuest' },
      { label: 'ExerciseTracking (Week 07)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week07/ExerciseTracking' },
      { label: 'Mindfulness (Week 05)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week05/Mindfulness' },
      { label: 'OnlineOrdering (Week 04)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week04/OnlineOrdering' },
      { label: 'YouTubeVideos (Week 04)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week04/YouTubeVideos' },
      { label: 'ScriptureMemorizer (Week 03)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week03/ScriptureMemorizer' },
      { label: 'Fractions (Week 03)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week03/Fractions' },
      { label: 'Journal App (Week 02)', url: 'https://github.com/IsaacIhoon-python/cse210-projects/tree/main/week02/Journal' },
    ],
    metrics: [
      { label: 'Projects Built', value: '17 / 17' },
      { label: 'Warnings', value: '0' },
      { label: 'Runtime', value: '.NET 10' },
    ],
  },
  {
    id: 'python-cli-suite',
    index: '06',
    title: 'Python Utilities & CLI Suite',
    category: 'Python',
    year: '2025',
    tagline: '7 refactored Python CLI applications featuring input validation, type hints, and clean entry points.',
    summary:
      'A curated collection of Python utilities spanning Wind-Chill meteorological calculation, Shopping Cart inventory management, Grade Calculator, Meal Cost Calculator, Interactive Adventure Game, Clever Stories, and CSE 110 fundamentals.',
    image: 'assets/images/python-cli.webp',
    alt: 'Dark matte mechanical keyboard and brushed aluminum dial representing Python CLI engineering',
    stack: ['Python 3.12', 'Type Hints', 'CLI UX', 'Validation'],
    repo: 'https://github.com/IsaacIhoon-python/Wind-Chill-Calculator',
    live: null,
    problem:
      'Early scripts lacked .py extensions, runtime validation, and clean modular functions, causing crashes on unexpected input or accidental formatting tags.',
    solution:
      'Refactored every utility into executable, type-annotated Python modules with main() entry guards, defensive input loops, docstrings, and comprehensive README documentation.',
    highlights: [
      'Stripped accidental HTML tags from wind_chill.py and validated F/C scale conversions.',
      'Fixed overwritten verb variable bug in clever_stories.py and tip prompt bug in meal_cost_calculator.py.',
      'Added empty-name/negative-price guards in shopping_cart.py and 0–100 bounds in grade_calculator.py.',
    ],
    subRepos: [
      { label: 'Wind-Chill Calculator', url: 'https://github.com/IsaacIhoon-python/Wind-Chill-Calculator' },
      { label: 'Shopping Cart', url: 'https://github.com/IsaacIhoon-python/Shopping-Cart' },
      { label: 'Grade Calculator', url: 'https://github.com/IsaacIhoon-python/Grade-Calculator' },
      { label: 'Meal Cost Calculator', url: 'https://github.com/IsaacIhoon-python/Meal_Cost_Calculator' },
      { label: 'Adventure Game', url: 'https://github.com/IsaacIhoon-python/Adventure-Game' },
      { label: 'Clever Stories', url: 'https://github.com/IsaacIhoon-python/My-first-python-program' },
      { label: 'Hello World (CSE 110)', url: 'https://github.com/IsaacIhoon-python/Hello-World' },
    ],
    metrics: [
      { label: 'Scripts Audited', value: '7 repos' },
      { label: 'Syntax Check', value: '100% pass' },
      { label: 'Smoke Tests', value: '7 / 7' },
    ],
  },
  {
    id: 'wdd131-dynamic-web',
    index: '07',
    title: 'Dynamic Web & Temples Gallery',
    category: 'Frontend',
    year: '2026',
    tagline: 'Interactive DOM filtering, country profile page, review forms, and personal web capstone.',
    summary:
      'Responsive web fundamentals suite featuring dynamic project filtering, a Nigeria place overview, filtered temple gallery, product review form with localStorage, and clean multi-page navigation.',
    image: 'assets/images/wdd131-showcase.webp',
    alt: 'Landscape photography featured in the WDD 131 dynamic web fundamentals site',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Grid', 'localStorage'],
    repo: 'https://github.com/IsaacIhoon-python/wdd131',
    live: 'https://isaacihoon-python.github.io/wdd131/project/index.html',
    problem:
      'Core frontend mastery requires rendering dynamic lists, handling mobile menus, and validating user submissions reliably without frameworks.',
    solution:
      'Built clean DOM-rendered components with responsive media queries, safe element creation, persistent filter state, and accessible aria attributes.',
    highlights: [
      'Refactored project cards to safe DOM creation and removed dead via.placeholder.com fallback.',
      'Rebuilt week02/bom-activity/bom.html into valid HTML5 with viewport metadata, label, and stylesheet.',
      'Added aria-expanded menu state, formatted numbers, rel="noopener noreferrer", and null guards across JS.',
    ],
    subRepos: [
      { label: 'Personal Portfolio Site (Live)', url: 'https://isaacihoon-python.github.io/wdd131/project/index.html' },
      { label: 'Filtered Temples (Live)', url: 'https://isaacihoon-python.github.io/wdd131/filtered-temples.html' },
      { label: 'Nigeria Place Page (Live)', url: 'https://isaacihoon-python.github.io/wdd131/place.html' },
      { label: 'Product Review Form (Live)', url: 'https://isaacihoon-python.github.io/wdd131/form.html' },
      { label: 'BoM Chapters List (Live)', url: 'https://isaacihoon-python.github.io/wdd131/week02/bom-activity/bom.html' },
      { label: 'Temple Album (Live)', url: 'https://isaacihoon-python.github.io/wdd131/week02/temple-assignment/temples.html' },
    ],
    metrics: [
      { label: 'Broken Refs', value: '0' },
      { label: 'JS Errors', value: '0' },
      { label: 'Live Pages', value: '6 pages' },
    ],
  },
  {
    id: 'wwr-rafting',
    index: '08',
    title: 'White Water Rafting Site',
    category: 'Frontend',
    year: '2025',
    tagline: 'Multi-page adventure brand website showcasing layout systems, typography, and responsive CSS.',
    summary:
      'Foundational WDD 130 web project delivering a cohesive multi-page rafting site (Home, About, Trips, Contact) alongside progressive exercises in Flexbox, box model, tables, and forms.',
    image: 'assets/images/wwr-rafting.webp',
    alt: 'White water rafting banner from the WDD 130 multi-page static website',
    stack: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Semantic Markup'],
    repo: 'https://github.com/IsaacIhoon-python/wdd130',
    live: 'https://isaacihoon-python.github.io/wdd130/wwr/index.html',
    problem:
      'Early-stage web projects often suffer from brittle positioning, broken relative paths, and inconsistent cross-page navigation.',
    solution:
      'Structured reusable layout stylesheets, semantic page regions, responsive trip grids, and verified asset paths across every HTML page.',
    highlights: [
      'Fixed 5 broken relative image paths across week01 and week02 exercises.',
      'Repaired an unclosed <nav> tag, malformed <img> attribute, and removed stray empty/fragment files.',
      'Upgraded README with live demo links and clear folder navigation.',
    ],
    subRepos: [
      { label: 'WWR Home (Live)', url: 'https://isaacihoon-python.github.io/wdd130/wwr/index.html' },
      { label: 'About Us (Live)', url: 'https://isaacihoon-python.github.io/wdd130/wwr/about.html' },
      { label: 'Trips & Packages (Live)', url: 'https://isaacihoon-python.github.io/wdd130/wwr/trips.html' },
      { label: 'Contact Page (Live)', url: 'https://isaacihoon-python.github.io/wdd130/wwr/contact.html' },
      { label: 'Week 01–05 Exercises', url: 'https://github.com/IsaacIhoon-python/wdd130' },
    ],
    metrics: [
      { label: 'Site Pages', value: '4 pages' },
      { label: 'Broken Refs', value: '0' },
      { label: 'Hosting', value: 'GitHub Pages' },
    ],
  },
];

export const experience = [
  {
    dates: '2025 — PRESENT',
    role: 'Front-End Developer / Technology & Digital Solutions Specialist',
    company: 'Danovate Solutions Limited',
    summary:
      'Build responsive web interfaces, reusable UI components, and API-connected experiences in distributed Agile/Scrum teams with a focus on performance and maintainability.',
    highlights: ['35% engagement improvement', '25% faster implementation', '40% lower load time'],
  },
  {
    dates: 'MAR 2026 — PRESENT',
    role: 'Executive Virtual Assistant & Automation Specialist',
    company: 'AVGA Digital Hub',
    summary:
      'Combine executive operations with workflow automation—building CRM pipelines, SOP systems, Zapier/Make integrations, and web updates for leadership.',
    highlights: ['~30% admin time reduced via automation', 'HubSpot · Zapier · Notion · Google Workspace'],
  },
  {
    dates: 'JUN 2025 — PRESENT',
    role: 'Administrative Clerk (Digital Systems & Support)',
    company: 'The Church of Jesus Christ of Latter-day Saints',
    summary:
      'Support digital administration, reporting systems, technology adoption, and troubleshooting across multiple units with strict confidentiality.',
    highlights: ['10+ units supported', '20% fewer support tickets'],
  },
];

export const credentials = [
  {
    title: 'Diploma — Web & Computer Programming',
    detail: 'Brigham Young University–Idaho · Completed June 2026',
  },
  {
    title: 'B.Sc. Mass Communication',
    detail: 'Benue State University, Makurdi, Nigeria · Completed December 2017',
  },
  {
    title: 'Executive Virtual Assistant Training',
    detail: 'AVGA Digital Hub · Completed March 2025',
  },
  {
    title: 'Continuous Learning',
    detail: 'HubSpot Inbound Marketing · AI Workflows · SQL & Databases · React / Next.js',
  },
];
