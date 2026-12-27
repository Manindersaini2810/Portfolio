export const site = {
  name: 'Maninder Singh',
  handle: 'Manindersaini2810',
  role: 'Full-Stack Developer, Cloud Security & ML',
  status: 'B.Tech IT student at NIT Jalandhar · Open to internships',
  location: 'Jalandhar, India',
  resume: '/resume/Maninder_Singh_Resume.pdf',
  github: 'https://github.com/Manindersaini2810',
  linkedin: 'https://www.linkedin.com/in/maninder-saini-448bb4324',
  instagram: 'https://www.instagram.com/saini786.writes?gwpx=MTI4ZnFreTd2cnR6aQ==',
  instagramHandle: '@saini786.writes',
  email: 'maninders.it.24@nitj.ac.in',
  personalEmail: 'captionmanindersingh@gmail.com',
  portrait: '/images/hero/profile.png',
};

export const heroStats = [
  { value: '400+', label: 'LeetCode problems solved' },
  { value: '1600+', label: 'Contest rating' },
  { value: '34K+', label: 'Attacks logged on Azure' },
  { value: '9', label: 'GitHub projects' },
];

export const stackLayers = [
  {
    name: 'Frontend',
    tools: 'React · Vite · Tailwind CSS · Recharts · Three.js',
  },
  {
    name: 'Backend',
    tools: 'Node.js · Express · FastAPI · REST APIs · Auth',
  },
  {
    name: 'Databases',
    tools: 'MongoDB · Mongoose · PostgreSQL · Prisma',
  },
  {
    name: 'Cloud & Security',
    tools: 'Azure · Microsoft Sentinel · Log Analytics · KQL',
  },
  {
    name: 'ML & AI',
    tools: 'PyTorch · ResNet50 · XGBoost · Scikit-Learn · Pandas',
  },
  {
    name: 'Fundamentals',
    tools: 'DSA · Computer Networks · DBMS · Operating Systems',
  },
];

export const toolkit = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'Prisma',
  'FastAPI',
  'Python',
  'PyTorch',
  'ResNet50',
  'XGBoost',
  'Azure',
  'Microsoft Sentinel',
  'KQL',
  'Tailwind CSS',
  'Mapbox',
];

export const projectCategories = [
  {
    id: 'all',
    label: 'All',
    heading: 'Everything in one place',
    description: 'My GitHub projects sorted into Full-Stack, ML & AI, and Cloud Security.',
  },
  {
    id: 'full-stack',
    label: 'Full-Stack',
    heading: 'Full-Stack Projects',
    description: 'Web apps I built with React, Node.js, databases, and APIs.',
  },
  {
    id: 'ml',
    label: 'ML & AI',
    heading: 'ML & AI Projects',
    description: 'Deep learning models, image classification, and college research.',
  },
  {
    id: 'security',
    label: 'Cloud & Security',
    heading: 'Cloud & Security',
    description: 'Hands-on Azure security lab work and log analysis.',
  },
];

export const fallbackProjects = [
  // ── Full-Stack ───────────────────────────────────────────
  {
    slug: 'revora-ai',
    title: 'RevoraAI',
    subtitle: 'Smart payment recovery web app',
    category: 'full-stack',
    kind: 'Full-Stack',
    year: '2026',
    language: 'JavaScript',
    featured: true,
    isFork: false,
    metric: '3 Steps',
    metricLabel: 'Suggest → Check → Send',
    description:
      'A web app that helps businesses win back failed payments. Instead of retrying blindly, it checks why a payment failed, suggests a better next step, runs safety rules, and confirms recovery only after the payment gateway says it succeeded.',
    highlights: [
      'Splits recovery into three clear steps: suggest an action, check it against rules, and only then send it.',
      'Only marks money as recovered when a real webhook confirms payment.',
      'Includes a full dashboard with recovery logs, risk cases, and test experiments.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    image: '/images/projects/RevoraAI.jpg',
    githubUrl: 'https://github.com/Manindersaini2810/RevoraAI',
    liveUrl: 'https://revora-ai-eight.vercel.app',
    order: 1,
  },
  {
    slug: 'dinesync',
    title: 'DineSync',
    subtitle: 'Restaurant QR ordering & fake order checks',
    category: 'full-stack',
    kind: 'Full-Stack',
    year: '2026',
    language: 'JavaScript',
    featured: true,
    isFork: false,
    metric: '82/100',
    metricLabel: 'Fake order check UI',
    description:
      'A restaurant QR ordering dashboard built around two everyday problems: stopping fake orders using QR, GPS, and OTP checks, and keeping queued orders safe when the internet drops.',
    highlights: [
      'Includes a review queue where owners can approve or reject flagged orders.',
      'Saves orders locally when offline and syncs them cleanly once the connection is back.',
      'Lets you click tables on a 2D/3D floor view to filter recent orders.',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Three.js'],
    image: '/images/projects/dinesync.svg',
    githubUrl: 'https://github.com/Manindersaini2810/DineSync',
    liveUrl: '',
    order: 2,
  },
  {
    slug: 'noway',
    title: 'NoWay',
    subtitle: 'Commercial real estate website',
    category: 'full-stack',
    kind: 'Full-Stack + ML',
    year: '2026',
    language: 'JavaScript',
    featured: true,
    isFork: false,
    metric: 'MERN+ML',
    metricLabel: 'Search, maps & pricing',
    description:
      'A property platform where buyers, brokers, and admins each get their own view. You can filter listings, search on a Mapbox map, and get price estimates from a small Python ML service.',
    highlights: [
      'Search and filter commercial properties right on an interactive Mapbox map.',
      'Separate login roles for buyers, brokers, and admins.',
      'Connects to a FastAPI service running an XGBoost model to estimate property prices.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'FastAPI', 'XGBoost', 'Mapbox'],
    image: '/images/projects/Noway.png',
    githubUrl: 'https://github.com/Manindersaini2810/NoWay',
    liveUrl: 'https://no-way-one.vercel.app',
    order: 3,
  },
  {
    slug: 'logifleet',
    title: 'LogiFleet',
    subtitle: 'Fleet & delivery tracking app',
    category: 'full-stack',
    kind: 'Team Project',
    year: '2026',
    language: 'JavaScript',
    featured: true,
    isFork: true,
    note: 'Frontend Lead',
    metric: 'Team',
    metricLabel: 'Dashboards & auth',
    description:
      'A team project for managing trucks, drivers, trips, fuel, and expenses in one place. I built the frontend dashboards, role-based pages, charts, and CSV exports.',
    highlights: [
      'Clean dashboards with Recharts to track trips, fuel, and maintenance costs.',
      'Handled JWT login flows and protected pages based on user role.',
      'Added one-click CSV export for tables and trip reports.',
    ],
    tags: ['React', 'Tailwind CSS', 'Recharts', 'Node.js', 'PostgreSQL', 'Prisma'],
    image: '/images/projects/LogiFleet.png',
    githubUrl: 'https://github.com/Manindersaini2810/LogiFleet',
    liveUrl: 'https://logi-fleet.vercel.app',
    order: 4,
  },

  // ── Cloud & Security ─────────────────────────────────────
  {
    slug: 'threat-radar-azure',
    title: 'Threat Radar Azure',
    subtitle: 'Live cloud honeypot & attack map',
    category: 'security',
    kind: 'Cloud Security',
    year: '2026',
    language: 'KQL',
    featured: true,
    isFork: false,
    metric: '34K+',
    metricLabel: 'Failed logins captured',
    description:
      'I spun up an open Windows VM on Azure on purpose to see how real attackers behave. It sent logs into Microsoft Sentinel, captured over 34,000 failed login attempts, and mapped where they came from.',
    highlights: [
      'Connected the Azure VM to Log Analytics and Microsoft Sentinel to collect live login logs.',
      'Logged 34,000+ real brute-force login attempts over RDP.',
      'Wrote KQL queries and added GeoIP data to plot attackers on a world map workbook.',
    ],
    tags: ['Azure', 'Microsoft Sentinel', 'Log Analytics', 'KQL', 'GeoIP'],
    image: '/images/projects/Threat-Radar-Azure.png',
    githubUrl: 'https://github.com/Manindersaini2810/threat-radar-azure',
    liveUrl: '',
    order: 5,
  },

  // ── ML & AI ──────────────────────────────────────────────
  {
    slug: 'veripix',
    title: 'VeriPix',
    subtitle: 'Spotting AI-generated images',
    category: 'ml',
    kind: 'College Research',
    year: '2026',
    language: 'Jupyter Notebook',
    featured: true,
    isFork: false,
    note: 'NIT Jalandhar',
    metric: 'Research',
    metricLabel: 'Fake image detection',
    description:
      'My minor research project at NIT Jalandhar. We are testing if a fake-image detector trained on one AI generator can still catch images made by newer generators it has never seen before.',
    highlights: [
      'Looks at why many detectors do well in training but miss images from unseen models.',
      'Team project with Pranshu and Darshit, mentored by Dr. Jaspal Kaur Saini.',
      'Organized notebooks testing detection methods across GAN and diffusion images.',
    ],
    tags: ['PyTorch', 'Computer Vision', 'Jupyter'],
    image: '/images/projects/veripix.svg',
    githubUrl: 'https://github.com/Manindersaini2810/VeriPix',
    liveUrl: '',
    order: 6,
  },
  {
    slug: 'lucas-landcover',
    title: 'LUCAS Land Cover',
    subtitle: 'Sorting satellite & land photos with ResNet50',
    category: 'ml',
    kind: 'Deep Learning',
    year: '2026',
    language: 'Jupyter Notebook',
    featured: true,
    isFork: false,
    metric: '80%+',
    metricLabel: 'Accuracy (up from ~32%)',
    description:
      'Trained a ResNet50 model in PyTorch to sort European land-cover photos into eight categories. With data augmentation and class balancing, validation accuracy jumped from about 32% to over 80%.',
    highlights: [
      'Lifted accuracy from a rough 32% ResNet18 baseline to over 80% with ResNet50.',
      'Balanced uneven classes and added image augmentations to cut overfitting.',
      'Checked results using precision, recall, confusion matrix, and macro F1.',
    ],
    tags: ['PyTorch', 'ResNet50', 'Torchvision', 'Scikit-Learn'],
    image: '/images/projects/Lucas-LandCover-classification.png',
    githubUrl: 'https://github.com/Manindersaini2810/Lucas-Landcover-Classification',
    liveUrl: '',
    order: 7,
  },
  {
    slug: 'rocky-isl',
    title: 'Rocky — ISL Translator',
    subtitle: 'Indian Sign Language helper',
    category: 'ml',
    kind: 'Hack Helix 2026',
    year: '2026',
    language: 'Python',
    featured: false,
    isFork: true,
    note: 'Hackathon',
    metric: 'ISL',
    metricLabel: 'Sign translation app',
    description:
      'A hackathon project we built at Hack Helix 2026 to help translate Indian Sign Language in the browser using Python and a simple web UI.',
    highlights: [
      'Built from scratch with our team during Hack Helix 2026.',
      'Pairs a Python backend with a straightforward HTML/JS interface.',
    ],
    tags: ['Python', 'Computer Vision', 'JavaScript', 'HTML'],
    image: '/images/projects/rocky-isl.svg',
    githubUrl: 'https://github.com/Manindersaini2810/Rocky',
    liveUrl: '',
    order: 8,
  },
  {
    slug: 'predict-diabetes',
    title: 'predict_diabetes',
    subtitle: 'Simple diabetes prediction model',
    category: 'ml',
    kind: 'ML Practice',
    year: '2025',
    language: 'Python',
    featured: false,
    isFork: false,
    metric: 'Python',
    metricLabel: 'Random Forest model',
    description:
      'A clean Python ML project that cleans missing medical values stored as zeros, fills them with medians, and trains a Random Forest classifier to predict diabetes risk.',
    highlights: [
      'Replaces invalid zero entries with medians before training.',
      'Keeps data prep, splitting, and model testing easy to follow.',
    ],
    tags: ['Python', 'Scikit-Learn', 'Random Forest', 'Pandas'],
    image: '/images/projects/predict-diabetes.svg',
    githubUrl: 'https://github.com/Manindersaini2810/predict_diabetes',
    liveUrl: '',
    order: 9,
  },
];

export const certGroups = ['All', 'Networking', 'Backend', 'Databases'];

export const fallbackCertificates = [
  {
    title: 'NPTEL: Demystifying Networking',
    issuer: 'NPTEL · IIT Bombay',
    group: 'Networking',
    date: ' October 2026',
    achievement: 'Elite certificate',
    image: '/images/certificates/nptel.png',
    originalUrl: '/images/certificates/nptelcertification.pdf',
    order: 1,
  },
  {
    title: 'Node.js (Intermediate)',
    issuer: 'HackerRank',
    group: 'Backend',
    date: 'November 2026',
    achievement: 'Skill certification · ID: B5A8967A5AD7',
    image: '/images/certificates/hackerrank-nodejs.jpg',
    originalUrl: '/images/certificates/hackerrank-nodejs.jpg',
    order: 2,
  },
  {
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    group: 'Databases',
    date: 'November 2026',
    achievement: 'Skill certification · ID: E8D90EE1E9F3',
    image: '/images/certificates/hackerrank-sql.jpg',
    originalUrl: '/images/certificates/hackerrank-sql.jpg',
    order: 3,
  },
];

export const capabilities = [
  {
    title: 'Full-Stack Web Apps',
    body: 'I build complete websites and dashboards with React, Node.js, MongoDB, and PostgreSQL — from login pages to APIs and charts.',
    proof: 'RevoraAI · DineSync · NoWay · LogiFleet',
  },
  {
    title: 'Cloud & Security Labs',
    body: 'I like setting up real cloud environments, reading attack logs, writing KQL queries, and thinking about how things break.',
    proof: '34K+ real logins captured on Azure',
  },
  {
    title: 'ML & Vision Projects',
    body: 'I train models with PyTorch and Scikit-Learn and connect them to real web apps when a problem actually needs ML.',
    proof: '80%+ LUCAS accuracy · VeriPix research',
  },
];

export const workflowSteps = [
  { step: 'Understand', body: 'Start with the actual problem and keep the plan simple.' },
  { step: 'Plan', body: 'Sketch out the pages, database tables, and APIs first.' },
  { step: 'Build', body: 'Write clean code step by step and test as I go.' },
  { step: 'Polish', body: 'Fix rough edges, check logs, and make sure it feels good to use.' },
];

export const journey = [
  {
    period: '2024 — Now',
    role: 'B.Tech in Information Technology',
    org: 'NIT Jalandhar',
    points: [
      'Currently in my third year, spending most of my time on web development, security, and machine learning.',
      'Working on VeriPix, our minor research project on detecting AI-generated images.',
    ],
  },
  {
    period: '2026',
    role: 'Amazon ML Summer School',
    org: 'Selected for selection test',
    points: [
      'Qualified the selection test covering math, probability, and machine learning basics.',
    ],
  },
  {
    period: '2026',
    role: 'Hack Helix 2026',
    org: 'Rocky — ISL Translator',
    points: [
      'Teamed up to build an Indian Sign Language translator web app during the hackathon.',
    ],
  },
  {
    period: 'Ongoing',
    role: 'Core Member',
    org: 'Cybernauts Society',
    points: [
      'Part of the society team helping out with tech events and peer sessions.',
      'Solved 400+ LeetCode problems with a 1600+ contest rating.',
    ],
  },
];

export const skills = [
  { group: 'Languages', items: 'JavaScript, Python, C++, SQL, HTML, CSS, KQL' },
  { group: 'Frontend', items: 'React, Vite, Tailwind CSS, Recharts, React Router' },
  { group: 'Backend', items: 'Node.js, Express, FastAPI, REST APIs, JWT Auth' },
  { group: 'Databases', items: 'MongoDB, Mongoose, PostgreSQL, Prisma' },
  { group: 'Cloud & Security', items: 'Microsoft Azure, Microsoft Sentinel, Log Analytics, GeoIP' },
  { group: 'ML & Data', items: 'PyTorch, ResNet50, XGBoost, Scikit-Learn, Pandas' },
];

export const recognition = [
  { big: '400+', of: 'LeetCode problems', where: '1600+ contest rating' },
  { big: '2026', of: 'Amazon ML School', where: 'Qualified selection test' },
  { big: '34K+', of: 'Logins analyzed', where: 'Azure Sentinel honeypot' },
];

export const hobbies = [
  {
    key: 'cricket',
    title: 'Cricket',
    badge: 'U-17 District Player',
    body: 'I play cricket and represented Patiala district at the Under-17 level.',
  },
  {
    key: 'chess',
    title: 'Chess',
    badge: 'U-19 Gold Medalist',
    body: 'Competitive Under-19 chess player and gold medalist at both inter-school and intra-school tournaments.',
  },
  {
    key: 'poetry',
    title: 'Punjabi Poetry',
    badge: '@saini786.writes',
    body: 'When I step away from the screen, I enjoy writing poetry in Punjabi. I share my pieces on Instagram.',
    href: 'https://www.instagram.com/saini786.writes?gwpx=MTI4ZnFreTd2cnR6aQ==',
  },
];

export const poems = [
  {
    id: 'seerat',
    title: 'Seerat',
    language: 'ਪੰਜਾਬੀ',
    image: '/images/poems/seerat.jpg',
    sign: 'M Saini',
    lines: [
      "ਤੇਰੀ ਸੂਰਤ 'ਤੇ ਨਹੀਂ,",
      "ਸੀਰਤ 'ਤੇ ਮਰਦਾ ਆਂ...",
      '',
      'ਤੂੰ ਕਰ ਚਾਹੇ ਨਾ ਕਰ,',
      'ਤੇਰਾ ਹੱਦ ਤੋਂ ਵੱਧ ਕੇ ਕਰਦਾ ਆਂ...',
      '',
      'ਕਿਤੇ ਦੂਰ ਨਾ ਹੋ ਜਾਵੀਂ,',
      'ਬਸ ਏਸੇ ਗੱਲੋਂ ਡਰਦਾ ਆਂ...',
      '',
      "ਸੋਹਣੇ ਚਾਹੇ ਲੱਖ ਨੇ ਦੁਨੀਆ 'ਤੇ,",
      "ਅਸੀਂ ਤਾਂ ਬਸ ਤੇਰੇ ਨਾਂ ਦੇ ਲੀਨ 'ਤੇ ਮਰਦੇ ਹਾਂ...",
    ],
  },
  {
    id: 'birthday-21',
    title: 'Umar 21',
    language: 'Punjabi',
    image: '/images/poems/umar-21.jpg',
    sign: 'Maninder',
    lines: [
      'Ki aaj bday mera chnga taan nhi lgh reha',
      'Umar beet rhi dino din, koi raah ni labh reha',
      '',
      'Hun mombatiyan nhi labh diyan fukka maarn nu',
      'Cake khareed lu main, par oh chaah ni labh reha',
      '',
      'Kuj gwaah le rishte khaas main,',
      'Kuj rab ne nawe bna dete ne',
      'Umar meri 21 hu gayi hai,',
      'Par ghar us rab da saini nu nhi labh reha,',
      'saini nu nhi labh reha',
    ],
  },
  {
    id: 'uljhi-kahani',
    title: 'Uljhi Kahani',
    language: 'Punjabi',
    image: '/images/poems/uljhi-kahani.jpg',
    sign: 'Maninder',
    lines: [
      'Main uljhi ik kahani dekhi',
      'Ik kudi badi seyani vekhi',
      '',
      'Ki darda da dariya c oo',
      'Pr shant sarowar pani vekhi',
      '',
      'Pahad dukha de lokoye onne',
      'Umar main udi niyani vekhi',
      '',
      'Zindagi de jad panne paltan lage',
      'Ohdi boli te bani vekhi',
      '',
      'Saini ne injh dekhya ohnu',
      'Jive ik mnn di rani dekhi',
      'Jive ik mnn di rani dekhi',
    ],
  },
];

export const contactTopics = [
  'Internship / Job',
  'Project Work',
  'Cloud / Security',
  'Just saying hi',
];
