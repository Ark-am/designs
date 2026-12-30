export interface Project {
  slug: string
  name: string
  type: string
  summary: string
  description: string
  technologies: string[]
  image: string
  url: string
}

// Each local preview uses screenshots from the corresponding Ark-am case study.
export const projects: Project[] = [
  {
    slug: 'ark-fom',
    name: 'Ark-FoM',
    type: 'Exam prep',
    summary: 'Manufacturing exam practice that remembers which answers were guesses.',
    description:
      'Students preparing for the CMfgT and CMfgE exams can flag a guess before answering. Even a correct guess returns for review alongside missed questions. On Android, flashcards work offline and harder cards come back more often.',
    technologies: ['Web', 'Android', 'Offline study'],
  },
  {
    slug: 'shoulder-to-cry-on',
    name: 'ShouldertoCryOn',
    type: 'Mental health',
    summary: 'A prototype for finding a therapist, joining a group or talking to a peer.',
    description:
      'We designed the experience around how people prefer to ask for help. The prototype explores private conversations by text, phone or video, plus anonymous participation and a personal journal.',
    technologies: ['Desktop', 'Mobile', 'Prototyping'],
  },
  {
    slug: 'growdie',
    name: 'growdie',
    type: 'Personal growth',
    summary: 'A social app where leaders plan daily activities and share progress.',
    description:
      'Members pick activities across seven areas of life, from professional development to fitness. The daily planner tracks what they finish, while a community feed, group chats and a leaderboard help them stay accountable.',
    technologies: ['Mobile', 'Messaging', 'Gamification'],
  },
  {
    slug: 'ark-sign',
    name: 'Ark-Sign',
    type: 'PDF signing',
    summary: 'Draw a signature on a PDF without uploading the document.',
    description:
      'Open a file, sign directly on the page and save a separate copy. The browser handles the document locally, and the Android app works offline. Neither version requires an account.',
    technologies: ['Web', 'Android', 'PDF'],
  },
  {
    slug: 'pebble-apps',
    name: 'Pebble Apps',
    type: 'Wearables',
    summary: 'Three shortcuts for controlling an Android phone from a Pebble watch.',
    description:
      'Use the watch to dial a contact, silence the phone or speak a command. Companion apps handle the action on Android, so the phone can stay in a pocket.',
    technologies: ['Pebble', 'Android', 'Voice commands'],
  },
  {
    slug: 'ark-board',
    name: 'Ark-Board',
    type: 'Project management',
    summary: 'A shared project board that keeps every handoff visible.',
    description:
      'We built Ark-Board for our own team. Drag a task between columns and its owner, due date, files and notes travel with it. Teams can share an entire board or just one card.',
    technologies: ['Responsive web', 'Drag and drop', 'File sharing'],
  },
  {
    slug: 'health-trek',
    name: 'HealthTrek',
    type: 'Healthcare',
    summary: 'A portal for patients in Bangladesh arranging care at home or abroad.',
    description:
      'Patients can compare hospitals, submit documents and book remote consultations. A content management system lets the HealthTrek team update doctor profiles, treatment information and articles in one place.',
    technologies: ['Web', 'CMS', 'Telemedicine'],
  },
  {
    slug: 'ark-compress',
    name: 'Ark-Compress',
    type: 'File compression',
    summary: 'Free tools for shrinking images, video, audio and PDF files.',
    description:
      'The web app lets people choose between local processing and uploading a file for server compression. Android users can also reduce image sizes directly on their phones.',
    technologies: ['Web', 'Android', 'File processing'],
  },
  {
    slug: 'ark-am-website',
    name: 'Ark-am Website',
    type: 'Company website',
    summary: 'The first home we built for Ark-am on the web.',
    description:
      'Our small team took the site from early layouts to implementation. We kept the pages light so visitors could quickly see our work, understand our services and get in touch.',
    technologies: ['React', 'Next.js', 'Tailwind CSS'],
  },
].map((project) => ({
  ...project,
  image: `${import.meta.env?.VITE_SHARED_MEDIA ?? ''}projects/${project.slug}.webp`,
  url: `#/projects/${project.slug}`,
}))
