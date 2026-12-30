export const services = [
  {
    id: 'software',
    short: 'Software',
    name: 'Custom software',
    label: ['CUSTOM', 'SOFTWARE'],
    accent: '#214bea',
    secondary: '#8955dc',
    plastic: '#1e45ff',
    dot: '#416cff',
    headline: ['Software', 'that scales'],
    intro: 'We build custom software for startups, growing businesses and enterprises across the US.',
    promise: ['Your business.', 'Your tools'],
    detail:
      'We turn manual processes into internal tools and customer portals that fit the way your team works.',
    tools: ['React', 'Next.js', 'Node.js', 'MongoDB'],
    stack: ['Front end', 'Framework', 'Back end', 'Database'],
    approach: ['Less admin.', 'More time'],
    choices: [
      [
        'Internal tools',
        'Bring tasks, records and approvals together in one place so your team can spend less time updating spreadsheets.',
      ],
      [
        'Customer portals',
        'Give your customers a secure place to manage requests and track progress without waiting on an email.',
      ],
    ],
    process: [
      [
        'Discovery',
        'We map the steps your team follows today and identify where custom software would save time.',
      ],
      [
        'Development',
        'We build and test in small releases so you can try the software and shape what comes next.',
      ],
      ['Deployment', 'We set up your production environment, migrate data and help your team get started.'],
    ],
  },
  {
    id: 'apps',
    short: 'Apps',
    name: 'Mobile & web apps',
    label: ['MOBILE', '& WEB'],
    accent: '#e34815',
    secondary: '#db2144',
    plastic: '#ff551e',
    dot: '#ff7a45',
    headline: ['One app.', 'All screens'],
    intro: 'Reach your customers with responsive web apps and native apps for iOS and Android.',
    promise: ['From idea', 'to app store'],
    detail: 'We plan your first release, design the screens, build the app and guide it through launch.',
    tools: ['React Native', 'Expo', 'Swift', 'Next.js'],
    stack: ['Cross-platform', 'Tooling', 'Native iOS', 'Web'],
    approach: ['At a desk.', 'On the go'],
    choices: [
      [
        'Mobile',
        'Take advantage of the camera, notifications and offline storage with an app made for iOS and Android.',
      ],
      [
        'Web',
        'Reach customers in their browser with a fast, responsive experience that works across screen sizes.',
      ],
    ],
    process: [
      ['Planning', 'We agree on your audience, the platforms they use and the first features they need.'],
      [
        'Prototyping',
        'We test the flow between screens before building the app and connecting your services.',
      ],
      ['Launch', 'We prepare store listings, handle submissions and deploy the web experience.'],
    ],
  },
  {
    id: 'cloud',
    short: 'Cloud',
    name: 'Cloud & DevOps',
    label: ['CLOUD', '& DEVOPS'],
    accent: '#80462f',
    secondary: '#d58a30',
    plastic: '#90502d',
    dot: '#bd917d',
    headline: ['Cloud built', 'to grow'],
    intro: 'Automated releases, monitoring and infrastructure that grows with your traffic.',
    promise: ['From commit', 'to production'],
    detail:
      'We review your cloud costs and deployment process, then design the infrastructure your product needs.',
    tools: ['AWS', 'Cloudflare', 'DigitalOcean', 'Google Cloud'],
    stack: ['Infrastructure', 'Edge network', 'Hosting', 'Cloud services'],
    approach: ['Ship often.', 'Stay online'],
    choices: [
      [
        'Releases',
        'A deployment pipeline runs checks and releases each update the same way, with a clear route back if anything goes wrong.',
      ],
      [
        'Monitoring',
        'Track service health, spot rising costs and put alerts and automated backups in place.',
      ],
    ],
    process: [
      ['Audit', 'We review the existing environment, security settings, performance and monthly spend.'],
      ['Automation', 'We define your infrastructure in code and automate how updates reach production.'],
      ['Operations', 'We set up logs, backups and alerts so you can catch issues early.'],
    ],
  },
  {
    id: 'design',
    short: 'Design',
    name: 'UI/UX design',
    label: ['UI/UX', 'DESIGN'],
    accent: '#007958',
    secondary: '#099ec6',
    plastic: '#009c72',
    dot: '#61d1a6',
    headline: ['Design that', 'feels right'],
    intro: 'Simpler interfaces shaped by user research, prototyping and usability testing.',
    promise: ['Start with', 'real people'],
    detail:
      'We study how people use your product and work through their biggest frustrations in a clickable prototype.',
    tools: ['Research', 'Wireframes', 'Figma', 'Design system'],
    stack: ['Discovery', 'Structure', 'Prototyping', 'Handoff'],
    approach: ['Clear paths.', 'Fewer taps'],
    choices: [
      [
        'User experience',
        'See where people hesitate and simplify their route through the product, from the first visit to finishing a task.',
      ],
      [
        'Visual design',
        'Make every screen feel familiar with a consistent set of colors, type styles and reusable components.',
      ],
    ],
    process: [
      ['Research', 'We talk with users and identify the steps that need to be easier.'],
      ['Prototype', 'We turn wireframes into interactive designs in Figma and test them against real tasks.'],
      [
        'Handoff',
        'We document components, responsive layouts and interaction states for the development team.',
      ],
    ],
  },
] as const

export type Service = (typeof services)[number]
export const site = 'https://www.ark-am.com'
export const email = 'contact@ark-am.com'
export const phone = '+1 (470) 855-0973'
export const phoneLink = 'tel:+14708550973'
