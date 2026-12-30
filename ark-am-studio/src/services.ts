export const services = [
  {
    id: 'software',
    name: 'Custom software',
    detail:
      'We build internal tools and customer portals around the way your team works. Track approvals, records and requests in one place instead of moving data between spreadsheets.',
    tools: ['React', 'Next.js', 'Node.js', 'MongoDB'],
  },
  {
    id: 'apps',
    name: 'Mobile & web apps',
    detail:
      'We plan your first release with you, prototype the screens, then build and test the app. We handle web deployment and submissions to the App Store and Google Play.',
    tools: ['React Native', 'Expo', 'Swift', 'Next.js'],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    detail:
      'We review your hosting costs and how you ship changes. We automate deployments, set up monitoring and test backups so your team can recover quickly when something breaks.',
    tools: ['AWS', 'Cloudflare', 'DigitalOcean', 'Google Cloud'],
  },
  {
    id: 'design',
    name: 'UI/UX design',
    detail:
      'We talk to your users and watch where they get stuck. We test simpler paths in a clickable prototype and document the layouts, components and interactions for developers.',
    tools: ['Research', 'Wireframes', 'Figma', 'Design systems'],
  },
] as const

export const site = 'https://www.ark-am.com'
export const email = 'contact@ark-am.com'
export const phone = '+1 (470) 855-0973'
export const phoneLink = 'tel:+14708550973'
