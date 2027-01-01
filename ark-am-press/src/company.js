export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/company/ark-am-2021/' },
  { label: 'Instagram', url: 'https://www.instagram.com/ark_am_2021/' },
  { label: 'Facebook', url: 'https://www.facebook.com/arkam2021/' },
  { label: 'X', url: 'https://x.com/ark_am_2021/' },
  { label: 'GitHub', url: 'https://github.com/Ark-am/' },
]

const andalib = {
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/andalibkibria/' },
  instagram: { label: 'Instagram', url: 'https://www.instagram.com/andalib_kibria/' },
  facebook: { label: 'Facebook', url: 'https://www.facebook.com/andalib.kibria/' },
  x: { label: 'X', url: 'https://x.com/andalib_kibria' },
  github: { label: 'GitHub', url: 'https://github.com/andalibkibria' },
}

export const about = {
  title: 'The who, what and why of Ark-am',
  paragraphs: [
    'We started Ark-am with a simple question. What would it take to run a technology company that does right by its clients? For us, that starts with being honest about what we can build, what it will cost and how long it will take. We want to build a company that’s halal.',
    'We bring different backgrounds to the same table. We also have a few products of our own in mind that, God willing, will make a difference in people’s lives. Take the time to decide what’s best for you. If our paths cross, we look forward to meeting you.',
    'Thank you and peace.',
  ],
  halal: 'Halal (حلال) means “permissible” in Arabic. It describes what Islamic law allows. For us, it’s also a commitment to act honestly and ethically in our work.',
  images: [
    'company/about-1.webp',
    'company/about-2.webp',
    'company/about-3.webp',
    'company/about-4.webp',
    'company/about-5.webp',
  ],
  imageAlts: [
    'Andalib and Kamal at a café table',
    'Andalib and Kamal at an event',
    'Kamal and Andalib on the road',
    'The Ark-am workspace with three monitors displaying code',
    'A laptop and an external monitor at a developer’s desk',
  ],
  team: [
    {
      name: 'Andalib Kibria',
      alias: 'Andy K',
      role: 'Managing Director',
      group: 'Leadership',
      image: 'company/andalib.webp',
      signature: 'company/ak.webp',
      available: false,
      links: Object.values(andalib),
    },
    {
      name: 'Kamal Hossain',
      role: 'Software Engineer',
      group: 'Engineering',
      image: 'company/kamal.webp',
      signature: 'company/kh.webp',
      available: false,
      links: [
        { label: 'GitHub', url: 'https://github.com/kamal-hossain/' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/devkamal/' },
      ],
    },
    {
      name: 'Andalib Kibria',
      role: 'Front-End Developer',
      group: 'Engineering',
      image: 'company/front-end.webp',
      signature: 'company/ak.webp',
      available: true,
      links: [andalib.linkedin, andalib.github],
    },
    {
      name: 'Andy K',
      role: 'Content Creator',
      group: 'Marketing',
      image: 'company/creator.webp',
      signature: 'company/ak.webp',
      available: true,
      links: [andalib.instagram, andalib.facebook],
    },
  ],
  steps: [
    {
      title: 'Discovery & Strategy',
      description: 'We learn how your business operates, agree on the problem and set out the technical requirements, budget and schedule.',
      slug: 'custom-software',
      image: 'company/discovery.webp',
    },
    {
      title: 'Design & Prototype',
      description: 'We map the screens and make a clickable prototype so you can try the product and give us feedback before we write code.',
      slug: 'design-layout',
      image: 'company/prototype.webp',
    },
    {
      title: 'Develop & Integrate',
      description: 'We build and test the software in stages, connect it to your existing tools and review each milestone with you.',
      slug: 'mobile-web',
      image: 'company/development.webp',
    },
    {
      title: 'Launch & Support',
      description: 'We release your product, document how to run it and stay available for monitoring, fixes and updates.',
      slug: 'cloud-devops',
      image: 'company/launch.webp',
    },
  ],
  founder: { label: 'Mushfeq Noor Afsar', url: 'https://www.linkedin.com/in/mushfeq-noor-afsar-285b8954/' },
  nameStory: [
    'The short answer is Batman. Co-founders Andalib Kibria and Mushfeq Noor Afsar wanted to show the next generation that a company can earn a profit, sustain itself and give people hope. When we have a hard decision to make, we sometimes ask what Batman would do.',
    'We both love the Dark Knight and the Arkham games. We also like the idea that anyone on the team can put on the mask and lead. The other spellings were taken, so we made this one our own.',
    'An ark can be a vessel like Noah’s, or a place of safety. The word can also refer to the sacred chest in Hebrew tradition or the cabinet that holds Torah scrolls in a synagogue.',
    'The “am” could stand for Andalib and Mushfeq. It could even come from “A huMan.” Sometimes all a company has is its word. So why Ark-am? Why not.',
  ],
}

export const serviceOverview = {
  title: 'Consult, design, code and deploy',
  description: 'We specialize in web and app development. Bring us your idea and budget. We’ll work out what to build first, agree on a timeline and check in with you at every milestone.',
  stats: [
    { value: '80,000+', label: 'Lines of original code' },
    { value: '24/7', label: 'Support and updates' },
    { value: '1', label: 'Missed deadline' },
  ],
  qr: 'company/qr.webp',
  faq: [
    {
      question: 'What’s included in a custom software project?',
      answer: 'We define the requirements, plan the system and database, build the front and back ends and deploy the application. You get the documentation to run it.',
    },
    {
      question: 'Can you build a mobile app?',
      answer: 'Yes. Our iOS and Android work includes native and cross-platform apps for phones and tablets. We can build a responsive web version too.',
    },
    {
      question: 'Do you handle cloud infrastructure?',
      answer: 'Yes. We design networks, automate releases and set up monitoring across AWS, Cloudflare, DigitalOcean and Google Cloud.',
    },
    {
      question: 'Can we start with UI and UX design?',
      answer: 'Yes. We research how people use your product, sketch the screens and make a working Figma prototype. Your developers receive a documented design system.',
    },
    {
      question: 'How do you take a project from idea to launch?',
      answer: 'We agree on goals and requirements, prototype the design, build and integrate the product in stages, then launch it and provide ongoing support.',
    },
    {
      question: 'How do you manage budgets and timelines?',
      answer: 'We use your budget to set a realistic scope and schedule. At each milestone we show you what’s ready and review any changes together.',
    },
    {
      question: 'Will you support the software after launch?',
      answer: 'Yes. You own the system from handoff, and we offer continued support, performance monitoring and updates.',
    },
  ],
}

const studies = {
  'ark-board': 'Ark-Board',
  'ark-compress': 'Ark-Compress',
  'health-trek': 'HealthTrek',
  'shoulder-to-cry-on': 'ShouldertoCryOn',
  'pebble-apps': 'Pebble Apps',
  'ark-am-website': 'Ark-am Website',
  growdie: 'growdie',
}

function projectLinks(...slugs) {
  return slugs.map(slug => ({ label: studies[slug], url: '#/projects/' + slug }))
}

export const services = [
  {
    slug: 'custom-software',
    title: 'Custom Software Solutions',
    description: 'Internal tools, customer portals and automation built around the way your business works.',
    image: 'company/software.webp',
    imageAlt: 'A developer working on a laptop beside a phone',
    skills: [
      'Requirements and system architecture',
      'Cost and timeline estimates',
      'Full-stack development',
      'Database design and management',
    ],
    tools: ['VS Code', 'JavaScript', 'React.js', 'Next.js', 'Node.js', 'MongoDB', 'AWS', 'DigitalOcean', 'Google Cloud'],
    sections: [
      {
        title: 'What we build',
        paragraphs: [
          'A spreadsheet can be a great starting point. When your team has to retype the same order in three different systems, it’s worth asking what that costs in time and errors.',
          'Ready-made software often costs less up front. A custom application can bring those steps together, keep your business rules in one place and change as your team grows. We’ll work out the trade-offs with you before writing code.',
        ],
        images: ['company/software-alt.webp'],
      },
      {
        title: 'Who it’s for',
        paragraphs: [],
        bullets: [
          'Startups building a first release that can grow with demand.',
          'Growing teams replacing repetitive tasks and disconnected tools.',
          'Enterprises updating older systems while daily operations continue.',
        ],
      },
      {
        title: 'Our four-step process',
        paragraphs: [],
        bullets: [
          'Discovery. Identify where work slows down, define requirements and agree on the scope, cost and timeline.',
          'Architecture. Plan how the software, database and APIs will fit together.',
          'Development. Build the interface and back end in stages, reviewing working features with you along the way.',
          'Deployment. Configure hosting, release the application and show your team how to run it.',
        ],
      },
      {
        title: 'What you receive',
        paragraphs: [
          'You get a written estimate and requirements, system and database designs, API specifications and a working application on your hosting platform. We document the setup so your team can own it from the first day.',
        ],
      },
      {
        title: 'How we build it',
        paragraphs: [
          'We use JavaScript with React and Next.js for the screens your customers see. Node.js handles business rules and integrations. We plan how MongoDB stores and retrieves your data as it grows, then configure hosting on AWS, DigitalOcean or Google Cloud.',
        ],
      },
    ],
    links: projectLinks('ark-board', 'health-trek', 'ark-compress', 'shoulder-to-cry-on', 'growdie'),
    faq: [
      {
        question: 'What makes software custom?',
        answer: 'It’s designed around one organization’s processes, data and users. A customer portal that applies your own approval rules is one example.',
      },
      {
        question: 'How much of the project can you handle?',
        answer: 'We can take it from requirements and estimates through design, development, hosting, launch and documentation.',
      },
      {
        question: 'Which technologies do you use?',
        answer: 'Our usual stack includes React, Next.js, Node.js and MongoDB. We choose a hosting platform with you based on what the application needs.',
      },
      {
        question: 'How do you estimate costs?',
        answer: 'We start with a free consultation. Once we understand the problem and your budget, we estimate the time and cost for an agreed scope.',
      },
      {
        question: 'Who owns the finished software?',
        answer: 'You do. We hand over the application and its documentation so your team can run and maintain it.',
      },
    ],
  },
  {
    slug: 'mobile-web',
    title: 'Mobile & Web Applications',
    description: 'iOS, Android and web apps that work across phones, tablets and desktop browsers.',
    image: 'company/mobile-alt.webp',
    imageAlt: 'A mobile app running on a phone beside a toy and a speaker',
    skills: [
      'iOS and Android development',
      'Responsive websites and browser compatibility',
      'Interface design, security and authentication',
      'App state and performance tuning',
    ],
    tools: ['Whiteboard', 'Sketchbook', 'Trello', 'Figma', 'Canva', 'React Native', 'Expo', 'Swift', 'React.js', 'Next.js'],
    sections: [
      {
        title: 'What we build',
        paragraphs: [
          'From a marketing website to an app that runs on several platforms, we start with the task someone came to finish. We sketch each step and try it in a prototype before investing in development.',
          'A long wait, an unclear menu or a button out of reach can lose a customer. We check how screens load and respond, how people navigate and how they sign in securely. Accessibility and performance are part of every build.',
        ],
        images: ['company/mobile.webp'],
      },
      {
        title: 'Who it’s for',
        paragraphs: [],
        bullets: [
          'New products launching on the devices their customers use most.',
          'Businesses bringing an established brand to the web or mobile.',
          'Teams rebuilding an app that’s become slow or difficult to maintain.',
        ],
      },
      {
        title: 'Our four-step process',
        paragraphs: [],
        bullets: [
          'Framing. Sketch and document how someone gets from their first screen to a finished task.',
          'Design. Review detailed mockups in your brand’s colors, typography and visual style.',
          'Build. Develop and test reusable components and check the working product against the approved design with you.',
          'Launch. Get your sign-off, submit to app stores or deploy to the web and monitor performance after release.',
        ],
      },
      {
        title: 'What you receive',
        paragraphs: [
          'You get documented user journeys, approved mockups and a tested web, iOS or Android app for the platforms we agreed on. We handle publishing and track performance after launch.',
        ],
      },
      {
        title: 'How we build it',
        paragraphs: [
          'We sketch on paper or a whiteboard and track work in Trello. Figma and Canva help us test the design. React Native and Expo let us share code between iOS and Android, while Swift gives us access to native iOS features.',
          'On the web, we use React and Next.js to deliver pages that adapt to different screen sizes. We manage app state and tune rendering so the interface stays responsive as data changes.',
        ],
      },
    ],
    links: projectLinks('shoulder-to-cry-on', 'pebble-apps', 'growdie', 'ark-board', 'ark-am-website'),
    faq: [
      {
        question: 'Can one app run on both iOS and Android?',
        answer: 'Yes. React Native and Expo let us build for both platforms from a shared codebase. We also build native iOS apps in Swift.',
      },
      {
        question: 'Do you also build for the web?',
        answer: 'Yes. We test responsive web apps in major browsers, from small phone screens to wide desktop monitors.',
      },
      {
        question: 'When do we get to try the app?',
        answer: 'You can review the flow and mockups before development. During the build, we meet regularly to try working features and review progress.',
      },
      {
        question: 'Do you submit apps to the App Store and Google Play?',
        answer: 'Yes. Once you approve the release, we manage submission and monitor the app’s performance after launch.',
      },
    ],
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud & DevOps Engineering',
    description: 'Cloud infrastructure, automated releases and monitoring for the software your team relies on.',
    image: 'company/cloud.webp',
    imageAlt: 'The Ark-am website on a phone mounted to motorcycle handlebars',
    skills: [
      'Cloud architecture and infrastructure as code',
      'Network security and cost management',
      'Disaster recovery and business continuity',
      'Monitoring, logging and alerts',
    ],
    tools: ['AWS', 'Cloudflare', 'DigitalOcean', 'Google Cloud', 'Docker', 'Linux', 'GitHub', 'Bitbucket', 'Loki'],
    sections: [
      {
        title: 'What we build',
        paragraphs: [
          'A cloud bill that jumps without warning or a release that only one person knows how to run is a good reason to review your setup. We look at your usage, costs and reliability, then plan changes with you.',
          'We describe infrastructure in version-controlled files so we can recreate an environment reliably. Automated pipelines build, test and deploy changes consistently across development, staging and production. We also plan how to scale capacity with traffic.',
        ],
        images: ['company/cloud-alt.webp'],
      },
      {
        title: 'Who it’s for',
        paragraphs: [],
        bullets: [
          'Teams ready to automate manual releases.',
          'Growing platforms that need more capacity and predictable costs.',
          'Businesses with access, compliance and recovery requirements.',
        ],
      },
      {
        title: 'Our four-step process',
        paragraphs: [],
        bullets: [
          'Audit. Review your setup, one-time and recurring costs, and current security controls.',
          'Design. Plan the cloud architecture, network and identity and access management policies around your requirements.',
          'Implementation. Provision infrastructure from code, configure release pipelines and test each environment.',
          'Monitoring. Set up dashboards, reports and alerts so your team can spot issues early.',
        ],
      },
      {
        title: 'What you receive',
        paragraphs: [
          'You get audit findings, a network and access plan, repeatable infrastructure and release pipelines, and monitoring dashboards. We document backups, failover and recovery so your team knows how to restore service after an interruption.',
        ],
      },
      {
        title: 'How we build it',
        paragraphs: [
          'We use AWS, Google Cloud or DigitalOcean for hosting and Cloudflare for DNS and delivery. Docker and Linux keep environments consistent. GitHub or Bitbucket tracks changes and runs releases, and Loki brings logs together for monitoring.',
        ],
      },
    ],
    links: projectLinks('ark-am-website', 'ark-compress', 'ark-board', 'growdie', 'shoulder-to-cry-on'),
    faq: [
      {
        question: 'What does a cloud and DevOps project cover?',
        answer: 'We can audit your current setup, design the architecture, automate infrastructure and deployments, and put recovery plans and monitoring in place.',
      },
      {
        question: 'Which platforms do you support?',
        answer: 'We work with AWS, Cloudflare, DigitalOcean and Google Cloud.',
      },
      {
        question: 'What does CI/CD mean?',
        answer: 'Continuous integration and continuous deployment. A pipeline checks changes, builds the software, runs tests and releases the update automatically.',
      },
      {
        question: 'Can you help lower our cloud bill?',
        answer: 'We review recurring charges against actual usage, then look for unused resources and capacity we can adjust without hurting performance.',
      },
    ],
  },
  {
    slug: 'design-layout',
    title: 'UI/UX Design & Layout',
    description: 'User research, clickable prototypes and design systems that developers can build from.',
    image: 'company/design.webp',
    imageAlt: 'The Ark-am mark on a laptop screen',
    skills: [
      'User research and journey mapping',
      'Wireframes and interactive prototypes',
      'Responsive and adaptive layouts',
      'Usability studies and A/B testing',
    ],
    tools: ['Miro', 'Trello', 'Figma', 'Adobe XD', 'Adobe Illustrator', 'Adobe Photoshop', 'Canva', 'Slack'],
    sections: [
      {
        title: 'What we design',
        paragraphs: [
          'A wireframe is a good place to discover that people can’t find the next step. Moving a button on a sketch costs far less than rebuilding a finished screen. We test the structure early and refine it with feedback from the people who will use it.',
          'We study existing workflows, compare similar products and outline who each screen serves. Then we work through layout, typography, color and controls, checking how they adapt from a small phone to a wide monitor.',
        ],
        images: ['company/design-alt.webp'],
      },
      {
        title: 'Who it’s for',
        paragraphs: [],
        bullets: [
          'New products testing an idea before committing to development.',
          'Existing apps where customers get stuck or abandon a task.',
          'Teams that need shared design standards across screens and products.',
        ],
      },
      {
        title: 'Our four-step process',
        paragraphs: [],
        bullets: [
          'Research. Gather feedback, study competitors and map user needs and workflows.',
          'Wireframes. Sketch the structure and navigation for each task.',
          'Prototyping. Build a clickable Figma model, observe how people use it and compare alternatives in A/B tests.',
          'Handoff. Document the components and package the visual assets for the developers who will build the product.',
        ],
      },
      {
        title: 'What you receive',
        paragraphs: [
          'You get research findings, competitor comparisons and user profiles, plus wireframes, a clickable prototype and the results of usability and A/B tests. A documented design system gives the development team the components, rules and files to put it all together.',
        ],
      },
      {
        title: 'Our design tools',
        paragraphs: [
          'We map journeys and organize tasks with Miro and Trello. Figma and Adobe XD help us prototype interactions. We prepare visuals in Illustrator, Photoshop and Canva and collect feedback in Slack.',
        ],
      },
    ],
    links: projectLinks('ark-am-website', 'growdie', 'shoulder-to-cry-on', 'health-trek'),
    faq: [
      {
        question: 'How do UI and UX differ?',
        answer: 'UI is the user interface, including the controls, colors and type on each screen. UX is the user experience, including how easy it is to finish a task across those screens.',
      },
      {
        question: 'What happens before development?',
        answer: 'We research user needs, sketch the layout, test a clickable prototype and document the design for the development team.',
      },
      {
        question: 'Which tools do you design with?',
        answer: 'We work in Figma and Adobe XD with Illustrator, Photoshop and Canva for visual assets. We use Miro, Trello and Slack to collaborate.',
      },
      {
        question: 'Can our own developers build the app?',
        answer: 'Yes. We hand over documented components and visual assets that your developers or another team can use.',
      },
    ],
  },
]
