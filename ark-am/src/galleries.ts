// Captions follow the numbered WebP files in each project's original gallery order.
const captions: Record<string, Record<string, string[]>> = {
  'ark-fom': {
    Web: [
      'Dashboard',
      'Machining chapter notes',
      'Quiz setup',
      'Feedback on a correct guess',
      'Questions to review',
      'Mock exam options',
    ],
    Android: [
      'Daily progress',
      'Answer explanation',
      'Flashcard settings',
      'Timed exam formats',
      'Question bank search',
      'Mathematics notes',
      'Missed and saved questions',
      'Flagged exam question',
    ],
  },
  'shoulder-to-cry-on': {
    Prototype: [
      'Desktop home page',
      'Mobile welcome screen',
      'Paths to support',
      'Membership pricing',
      'Team profiles',
      'Early design boards',
    ],
    Branding: ['Logo concept', 'Handwritten wordmark'],
  },
  growdie: {
    'Daily planning': ['First daily planner', 'Daily schedule', 'Growth journey'],
    Community: [
      'Early feed design',
      'Personal feed',
      'Community feed',
      'Group chat',
      'Messages',
      'Groups',
      'Events',
    ],
    'Member tools': ['Leaderboard', 'Rewards store', 'Activity search', 'Search results', 'Development team'],
  },
  'ark-sign': {
    Web: ['Signing home page', 'Desktop PDF picker', 'Mobile PDF picker'],
    Android: ['Signing a sample form'],
  },
  'pebble-apps': {
    Pebble: ['Phone dialer', 'Phone sound modes', 'Voice command for a timer'],
  },
  'ark-board': {
    Web: ['DragToDone landing page', 'Project dashboard', 'Board and task cards', 'Task details'],
  },
  'health-trek': {
    Web: ['Hospital directory', 'Doctor profiles', 'Treatment options', 'Airport and hotel transfers'],
  },
  'ark-compress': {
    Web: ['Compression settings', 'Batch download', 'Mobile file picker'],
    Android: ['On-device compression'],
  },
  'ark-am-website': {
    Design: ['Early layout studies', 'Home page', 'Blog index', 'Page designs in Figma'],
  },
}

export const galleries: Record<string, { image: string; caption: string; group: string }[]> =
  Object.fromEntries(
    Object.entries(captions).map(([slug, groups]) => {
      const shots = Object.entries(groups).flatMap(([group, labels]) =>
        labels.map((caption) => ({ group, caption })),
      )
      return [
        slug,
        shots.map((shot, i) => ({
          ...shot,
          image: `${import.meta.env?.VITE_SHARED_MEDIA ?? ''}studies/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
        })),
      ]
    }),
  )
