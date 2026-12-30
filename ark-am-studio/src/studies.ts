interface Study {
  color: string
  title: string
  introduction: string
  facts: [string, string][]
  challenge: string
  story: string[]
  features: [string, string][]
  product?: [string, string]
  companion?: [string, string]
}

// The project card supplies the name, image and category. Each story adds
// context for the design decisions and links only to the actual products.
export const studies: Record<string, Study> = {
  'ark-fom': {
    color: '#cc480d',
    title: 'Fundamentals of Manufacturing',
    introduction:
      'Students and working engineers can prepare for the CMfgT and CMfgE certification exams in a browser or study offline on Android.',
    facts: [
      ['57', 'Chapters'],
      ['1,768', 'Practice questions'],
      ['916', 'Flashcards'],
      ['4', 'Mock exam formats'],
    ],
    challenge: 'Behind a 90% score',
    story: [
      'In a ten-question machining quiz, one learner got nine answers right. Two of those answers were guesses. A list of mistakes would send them back to just one question and leave the other two gaps hidden.',
      'We gave learners a way to mark uncertainty before choosing an answer. A good guess still earns a point. When the session ends, the review list includes all three questions worth another look.',
    ],
    features: [
      [
        'Chapter practice',
        'Read the notes, then take a quiz on the same material while the examples are still fresh.',
      ],
      [
        'Timed exams',
        'Flag questions to revisit and compare results by subject to plan the next study session.',
      ],
      [
        'Offline flashcards',
        'Rate each answer on Android. Harder cards return sooner, and the device keeps progress without a login.',
      ],
    ],
    product: ['Open web app', 'https://ark-fom.ark-am.com/'],
    companion: ['Google Play', 'https://play.google.com/store/apps/details?id=com.arkam.arkfom'],
  },
  'shoulder-to-cry-on': {
    color: '#007a72',
    title: 'Many ways to ask for support',
    introduction:
      'ShouldertoCryOn is a prototype that lets people explore professional therapy, peer conversations and community sessions on their own terms.',
    facts: [
      ['Desktop', 'Web prototype'],
      ['Mobile', 'Phone layouts'],
      ['1 to 1', 'Private conversations'],
      ['Groups', 'Shared sessions'],
    ],
    challenge: 'A choice of first steps',
    story: [
      'Someone ready to meet a therapist and someone who would prefer an anonymous conversation need different starting points. We explored both in a single product, alongside peer support, group sessions and workshops.',
      'The desktop and mobile prototypes map how a visitor could choose whom to talk to, how to communicate and how much to share. These screens show the concept as it was being refined.',
    ],
    features: [
      [
        'Find support',
        'Compare paths to a licensed therapist, a peer or a group without committing to a session first.',
      ],
      [
        'Choose a format',
        'The designs explore text, phone, video and avatar-based conversations, including anonymous participation.',
      ],
      [
        'Continue privately',
        'A journal and notepad give people a place to reflect between conversations and courses.',
      ],
    ],
    product: ['Visit platform', 'https://shouldertocryon.health/'],
  },
  growdie: {
    color: '#50760b',
    title: 'A daily plan for personal growth',
    introduction:
      'Built for the Grow or Die community, growdie brings a daily planner, a social feed and a leaderboard together for leaders working on long-term goals.',
    facts: [
      ['7', 'Focus areas'],
      ['Daily', 'Activity plans'],
      ['Points', 'Progress tracking'],
      ['Groups', 'Peer accountability'],
    ],
    challenge: 'Make effort visible',
    story: [
      'Founder Ike Ubasineke wanted members to see the progress their peers were making. The team, led on engineering by Kamal Hossain, built the experience around activities people could complete each day.',
      'Members can choose from hundreds of activities in personal development, professional skills, developing others, recreation, fitness, finances and emotional or spiritual well-being. They can combine activities into routines called stacks.',
    ],
    features: [
      ['Daily journey', 'Pick activities for a goal and check them off as the day unfolds.'],
      [
        'Social feed',
        'Share completions with the community and continue conversations in messages or groups.',
      ],
      ['Leaderboard', 'Points turn individual activity records into a friendly comparison between members.'],
    ],
    product: ['Visit the club', 'https://growordie.club/'],
    companion: ['App Store', 'https://apps.apple.com/us/app/growdie/id6739519886'],
  },
  'ark-sign': {
    color: '#af2856',
    title: 'Sign a PDF on your device',
    introduction:
      'Ark-Sign lets someone draw a signature directly on a PDF and save a separate copy. It runs in a browser and offline on Android.',
    facts: [
      ['15 MB', 'File limit'],
      ['100', 'Pages per PDF'],
      ['Local', 'File processing'],
      ['Free', 'No account required'],
    ],
    challenge: 'Keep the original intact',
    story: [
      'At Ark-am we often needed to add a signature to a form and return it. A simple task became a longer one when a service asked us to upload a private document, create an account or agree to a subscription.',
      'We kept the PDF on the device and made signing a drawing task. The result is a visible mark on the page. Certificate signing, identity checks and notarization are outside the scope of the tool.',
    ],
    features: [
      [
        'Place a signature',
        'Use a mouse, stylus or fingertip to sign at the exact point on a page where the mark belongs.',
      ],
      [
        'Correct a stroke',
        'Adjust the pen width, undo the last line or clear the page. Move between pages to add initials.',
      ],
      [
        'Save a copy',
        'Download the signed version separately. The Android app also works without a network connection after installation.',
      ],
    ],
    product: ['Open Ark-Sign', 'https://ark-sign.ark-am.com/sign-pdf'],
  },
  'pebble-apps': {
    color: '#b74318',
    title: 'Phone controls on your wrist',
    introduction:
      'Three small Pebble apps handle everyday Android phone tasks from a watch. Each one has a dedicated companion app on the phone.',
    facts: [
      ['3', 'Watch apps'],
      ['Android', 'Companion platform'],
      ['100', 'Recent calls'],
      ['3', 'Phone sound modes'],
    ],
    challenge: 'Fewer trips to the phone',
    story: [
      'The point of a shortcut on a watch is to finish something before you would have found your phone. We separated calling, sound settings and spoken commands so each task has a small menu and a clear action.',
      'Physical buttons work across the dialer’s watch lineup. Pebble Time 2 and Round 2 also offer touch controls. Voice commands depend on dictation support and the permissions available on the paired phone.',
    ],
    features: [
      [
        'Phone Dialer',
        'Choose a favorite, search the address book, enter a number or return a recent call. The watch asks for confirmation before dialing.',
      ],
      [
        'Phone Sound Mode',
        'Assign a watch button to open the app, then choose vibrate, silent or normal ringing.',
      ],
      [
        'Phone Voice Commands',
        'Review the transcribed request before the phone sends a text, starts directions or sets a timer. Vibrations signal the result.',
      ],
    ],
    product: ['Pebble app store', 'https://apps.repebble.com/apps/dev/ark-am_4f730a52c778b612530490bf'],
  },
  'ark-board': {
    color: '#254ad1',
    title: 'Project handoffs on a shared board',
    introduction:
      'Ark-Board is a task manager we built for our own team. A card carries its owner, files, notes and deadlines as it moves through the workflow.',
    facts: [
      ['Boards', 'Team workspaces'],
      ['Cards', 'Individual tasks'],
      ['2 levels', 'Sharing controls'],
      ['Drag & drop', 'Moving work'],
    ],
    challenge: 'What travels with a task?',
    story: [
      'Trello met our day-to-day needs, so building a custom alternative was hard to justify. During a break between projects, we revisited the idea and used Claude to help develop the first version in just over two weeks.',
      'Our priority was keeping decisions and attachments with each handoff. The team can change the layout, share a whole board or give someone access to a single card. The early screens use the original name, DragToDone.',
    ],
    features: [
      ['Move a card', 'Drag work between columns as its status changes without recreating the task.'],
      ['Keep the details', 'The assignee, due date, priority, notes and uploaded files stay on the card.'],
      [
        'Share the right view',
        'Invite teammates to a workspace or share an individual item. The layout adapts to phones, tablets and desktop displays.',
      ],
    ],
    product: ['Open Ark-Board', 'https://ark-board.ark-am.com/'],
    companion: ['Google Play', 'https://play.google.com/store/apps/details?id=com.arkam.arkboard'],
  },
  'health-trek': {
    color: '#006b90',
    title: 'Planning care across borders',
    introduction:
      'HealthTrek helps people in Bangladesh coordinate treatment near home or abroad. Its web portal connects hospital and doctor listings with documents, appointments and travel arrangements.',
    facts: [
      ['Web', 'Patient portal'],
      ['CMS', 'Content management'],
      ['Telehealth', 'Remote consultations'],
      ['Travel', 'Patient logistics'],
    ],
    challenge: 'One plan, many providers',
    story: [
      'A hospital appointment abroad can also mean collecting paperwork, applying for a visa and arranging airport transport and a hotel. HealthTrek needed a way to coordinate these steps with a patient and the care provider.',
      'Patients can create an account and submit documents in the portal. A content management system lets the HealthTrek team maintain doctor records, treatment information and educational articles as details change.',
    ],
    features: [
      [
        'Find a provider',
        'Browse hospitals, doctors and treatment information for care in Bangladesh and nearby countries.',
      ],
      [
        'Book a consultation',
        'Choose a healthcare professional for a remote appointment when an in-person visit is difficult.',
      ],
      [
        'Keep records current',
        'The administration tools bring provider profiles, patient submissions and published content into one workspace.',
      ],
    ],
    product: ['Visit HealthTrek', 'https://healthtrek.com.bd/'],
  },
  'ark-compress': {
    color: '#31713d',
    title: 'Smaller files for everyday sharing',
    introduction:
      'Ark-Compress started as a free image compression website. It now covers images, videos, MP3s and PDFs on the web, with an Android app for photos.',
    facts: [
      ['4', 'Media types'],
      ['2', 'Processing options'],
      ['Android', 'Mobile image tools'],
      ['Free', 'Access'],
    ],
    challenge: 'Make file size a choice',
    story: [
      'We wanted a community tool for people who need to reduce an image to fit an upload limit while keeping the detail they care about. Ark-am covered the initial development and domain costs so anyone could use it.',
      'The web experience distinguishes two ways of processing files. Local compression keeps a file on the device. Choosing server compression sends the selected file to the service for processing.',
    ],
    features: [
      ['Compress images', 'Reduce image size across several common formats with a simple file picker.'],
      [
        'Choose where it runs',
        'Decide between local and server processing before sharing a file with the service.',
      ],
      ['Work from a phone', 'Android users can reduce the size of photos directly on their devices.'],
    ],
    product: ['Open Ark-Compress', 'https://ark-compress.ark-am.com/'],
    companion: ['Google Play', 'https://play.google.com/store/apps/details?id=com.arkam.arkcompress'],
  },
  'ark-am-website': {
    color: '#6846bd',
    title: 'Our first company website',
    introduction:
      'Two people designed and built Ark-am’s first website. It introduced the studio, showed the work and gave potential clients a direct way to reach us.',
    facts: [
      ['2', 'Team members'],
      ['React', 'Interface'],
      ['Next.js', 'Framework'],
      ['Tailwind CSS', 'Styling'],
    ],
    challenge: 'Introduce a small studio',
    story: [
      'For our first release, visitors needed to understand our services, see a project and contact the team quickly. We shaped the navigation around those tasks and kept the pages light enough to load quickly.',
      'The next version gave more space to our personality and process. These early screens show how we first presented the company and connected our work to the people behind it.',
    ],
    features: [
      [
        'Page structure',
        'We planned the route from a service overview to a project example and a conversation.',
      ],
      [
        'Design and photography',
        'We used a Lenovo tablet and Sony NEX-3 camera alongside our development computers to create the visual material.',
      ],
      [
        'Implementation',
        'The team built the interface in React and Next.js, styled it with Tailwind CSS and managed the code on GitHub.',
      ],
    ],
    product: ['Visit version one', 'https://ark-am-v1.netlify.app/'],
  },
}
