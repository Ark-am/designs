// Pair each screenshot with its caption so that the two stay together when reordered.
function gallery(slug, shots) {
  return {
    images: shots.map(([name]) => `work/${slug}-${name}.webp`),
    captions: shots.map(([, caption]) => caption),
  }
}

const googlePlay = id => ({
  label: 'Google Play',
  url: `https://play.google.com/store/apps/details?id=com.arkam.${id}`,
})

export const projects = [
  {
    slug: 'ark-link',
    title: 'Ark-Link',
    description: 'One Android companion for three Pebble apps. Make a call, change your ringer or give a voice command from your wrist.',
    image: 'work/ark-link-cover.webp',
    links: [
      googlePlay('companion'),
      { label: 'Pebble Apps', url: '#/projects/pebble-apps' },
      { label: 'Ark-Link privacy policy', url: '#/ark-companion/privacy' },
    ],
    sections: [
      {
        title: 'When should the watch buzz?',
        paragraphs: [
          'Imagine the lights going down in a theater. You set your phone to silent on your watch, but your phone is buried in a bag. Can you trust that it worked?',
          'Android can reject a request to change the ringer. Ark-Link checks the actual setting after the request. Only when the two match does the watch buzz once and return to the watch face.',
        ],
      },
      {
        title: 'Pebble watch apps',
        paragraphs: [
          'Pair your watch in the Pebble app. On Android 7.0 and up, Ark-Link replaces the three separate companion apps. All three start turned off. Enable the ones you need, or keep the original companions for older watch apps.',
        ],
        bullets: [
          'Phone Dialer 1.2.0 or later',
          'Phone Sound Mode 1.1.0 or later',
          'Phone Voice Commands 1.2.0 or later',
        ],
        ...gallery('ark-link', [
          ['watch-dialer', 'The Pebble dialer menu with keypad, recent calls, favorites and contacts'],
          ['watch-sound', 'Silent selected in Phone Sound Mode'],
          ['watch-voice', 'A five-minute timer confirmed by Phone Voice Commands'],
        ]),
      },
      {
        title: 'Permissions on Android',
        paragraphs: [
          'Android sees a single companion. We added a second set of controls so you can let two watch apps look up contacts but allow only the dialer to place calls.',
          'Ark-Link offers six slots for quick commands. It keeps the last 50 numbers dialed from your watch separate from the call log on your phone.',
        ],
        portrait: true,
        ...gallery('ark-link', [
          ['android-home', 'Watch apps on the home screen'],
          ['android-dialer', 'Dialer permissions for calls and contacts'],
          ['android-sound', 'Ringer settings and Do Not Disturb access'],
          ['android-voice', 'Voice controls with calling disabled'],
          ['android-setup', 'Pairing and setup guide'],
          ['android-dark', 'All three watch apps in dark mode'],
          ['android-settings', 'Appearance and call history settings'],
        ]),
      },
    ],
  },
  {
    slug: 'ark-image',
    title: 'Ark-Image',
    description: 'Edit photos and mark up screenshots in your browser or offline on Android. Your images stay on your device.',
    image: 'work/ark-image-cover.webp',
    links: [
      { label: 'Open Ark-Image', url: 'https://ark-image.ark-am.com/' },
      googlePlay('arkimage'),
    ],
    sections: [
      {
        title: 'The lake or the canoe?',
        paragraphs: [
          'A 3:4 crop of our test photo keeps half of its width. Centering the frame cuts through the canoe. Shifting it right keeps the canoe intact but loses the trees on the left bank.',
          'To keep both in view, Expand canvas fills the space above and below the photo with a blurred copy of the scene. The two edits can then be stitched together and exported as one image.',
        ],
        bullets: ['9 adjustment sliders and 7 filters', 'Up to 50 undo steps', 'Canvas sizes up to 12 megapixels'],
      },
      {
        title: 'In the browser',
        paragraphs: [
          'Watch the trees along the shore as the Shadows slider goes from 0 to 29. The preview updates continuously, but we save the edit when you release the slider. One tap on Undo takes you back to 0.',
        ],
        ...gallery('ark-image', [
          ['web-adjust', 'The Shadows slider brightens the trees on shore'],
          ['web-filters', 'Golden filter at 58% intensity'],
          ['web-crop', 'A centered portrait crop cuts through the red canoe'],
          ['web-expand', 'The full scene on an expanded canvas'],
          ['web-stitch', 'The cropped and expanded photos stitched side by side'],
          ['web-export', 'Export settings for the combined JPEG'],
        ]),
      },
      {
        title: 'On Android',
        paragraphs: [
          'The controls sit below the image to keep your thumb clear of the preview. Use Redact to hide an address on a screenshot. You can undo the mark while editing. Once exported, the bar becomes part of the picture.',
        ],
        portrait: true,
        ...gallery('ark-image', [
          ['android-filters', 'The Vivid filter at 45%'],
          ['android-crop', 'A square crop around the whole canoe'],
          ['android-text', 'Two typefaces over the lake'],
          ['android-annotation', 'Screenshot markup and redaction controls'],
        ]),
      },
    ],
  },
  {
    slug: 'ark-fom',
    title: 'Ark-FoM',
    description: 'Study Fundamentals of Manufacturing for the CMfgT and CMfgE exams with quizzes, flashcards and timed practice tests.',
    image: 'work/ark-fom-cover.webp',
    links: [
      { label: 'Open Ark-FoM', url: 'https://ark-fom.ark-am.com/' },
      googlePlay('arkfom'),
    ],
    sections: [
      {
        title: 'What a 90% score can hide',
        paragraphs: [
          'A student answers nine of ten machining questions correctly. Two of those answers were guesses. A review of the one mistake would miss two topics that still need practice.',
          'We added an “I’m not sure” option before each answer. A lucky guess still earns credit, and it joins the missed answers in the review list. Our student now has three questions to revisit.',
        ],
        bullets: ['57 chapters', '1,768 multiple-choice questions', '916 flashcards', '4 mock exam formats'],
      },
      {
        title: 'Web study sessions',
        paragraphs: [
          'Each chapter connects the notes directly to a quiz. For a longer study session, learners can sit a timed exam, flag individual questions and review results by subject.',
        ],
        ...gallery('ark-fom', [
          ['web-dashboard', 'Daily goal, accuracy and study modes'],
          ['web-notes', 'Chapter 24 notes on machining'],
          ['web-practice', 'A ten-question quiz focused on weak and unseen material'],
          ['web-feedback', 'A correct guess about thread strength saved for review'],
          ['web-review', 'The missed question and two guesses ready for a retry'],
          ['web-exam', 'Exam formats and the subject breakdown'],
        ]),
      },
      {
        title: 'Offline practice on Android',
        paragraphs: [
          'Learners can rate how easily they recalled a flashcard. Harder cards return sooner. The app saves progress locally, so students can keep practicing offline without an account.',
        ],
        portrait: true,
        ...gallery('ark-fom', [
          ['android-dashboard', 'Completed daily goal and a chapter to revisit'],
          ['android-quiz', 'Explanation of a milling calculation'],
          ['android-flashcards', 'Flashcard session settings'],
          ['android-exams', 'Timed exams from 40 to 180 questions'],
          ['android-search', 'Question bank results for kanban'],
          ['android-notes', 'Math notes and shortcuts to drills'],
          ['android-review', 'Missed questions ready to retry'],
          ['android-flag', 'A flagged question with the time remaining'],
        ]),
      },
    ],
  },
  {
    slug: 'shoulder-to-cry-on',
    title: 'ShouldertoCryOn',
    description: 'An online therapy platform that gives people a choice of professional support, group sessions and peer conversations.',
    image: 'work/shoulder-to-cry-on-cover.webp',
    links: [
      { label: 'Visit the platform', url: 'https://shouldertocryon.health/' },
      { label: 'Meet the team', url: 'https://shouldertocryon.health/about' },
    ],
    sections: [
      {
        title: 'A place to be heard',
        paragraphs: [
          'The first idea was a place to talk to someone who would listen. As we explored what people might need next, it grew to include professional guidance and tools to use between conversations.',
          'By November 2026, the team had developed a model for keeping support affordable while protecting privacy. The prototype lets each person choose who to talk to, when to connect and how much of their identity to share.',
        ],
      },
      {
        title: 'Ways to connect',
        paragraphs: ['These early designs show the support options and how they fit together. We welcome feedback as we refine the prototype.'],
        bullets: [
          'Text, phone and video conversations, with avatar and anonymous options',
          'Licensed therapists, peer conversations, group sessions and a 24-hour community',
          'Workshops and courses, plus a journal, notepad, reports and wallet',
        ],
        ...gallery('shoulder-to-cry-on', [
          [1, 'Second desktop prototype'],
          [2, 'First mobile sign-in screen'],
          [3, 'Map of support options and communication channels'],
          [4, 'Pricing concept'],
          [5, 'Team profiles'],
          [6, 'Initial interface designs'],
          [7, 'The ShouldertoCryOn symbol on black'],
          [8, 'Handwritten wordmark'],
        ]),
      },
    ],
  },
  {
    slug: 'growdie',
    title: 'growdie',
    description: 'A social app where leaders plan activities, track progress and help one another build habits that last.',
    image: 'work/growdie-cover.webp',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/growdie/id6739519886' },
      { label: 'Visit the club', url: 'https://growordie.club/' },
      { label: 'From the founder', url: 'https://www.linkedin.com/posts/ike-ubasineke_growordie-growordieclub-growdie-activity-7280331102924247040-l6ES' },
    ],
    sections: [
      {
        title: 'Progress people can share',
        paragraphs: [
          'Founder Ike Ubasineke wanted to build a social network around the progress people make. Members plan activities, log results and encourage each other through a feed and chat. A points system and leaderboard help members stay accountable.',
          'Our team built growdie from the ground up, with lead software engineer Kamal Hossain doing much of the development.',
        ],
      },
      {
        title: 'Seven focus areas',
        paragraphs: ['Members choose from hundreds of activities and group them into stacks to build their own growth plan.'],
        bullets: [
          'Personal Development (PER)',
          'Professional Development (PRF)',
          'People Development (PEP)',
          'Play Experiential (PLX)',
          'Health & Fitness (H&F)',
          'Financial Health (FIH)',
          'Mental, Emotional & Spiritual (MES)',
        ],
      },
      {
        title: 'Inside the app',
        paragraphs: ['Three versions of the daily journey and feed show how the design evolved alongside messaging, groups and events.'],
        portrait: true,
        ...gallery('growdie', [
          [1, 'Daily journey, first iteration'],
          [2, 'Daily journey, second iteration'],
          [3, 'Daily journey, third iteration'],
          [4, 'Community feed, first iteration'],
          [5, 'Community feed, second iteration'],
          [6, 'Community feed, third iteration'],
          [7, 'Network chat'],
          [8, 'Messages'],
          [9, 'Groups'],
          [10, 'Events'],
          [11, 'Points leaderboard'],
          [12, 'Store'],
          [13, 'First search design'],
          [14, 'Updated search design'],
          [15, 'The growdie team'],
        ]),
      },
    ],
  },
  {
    slug: 'ark-sign',
    title: 'Ark-Sign',
    description: 'Draw a signature on a PDF and save a signed copy for free, without uploading the document or creating an account.',
    image: 'work/ark-sign-cover.webp',
    links: [
      { label: 'Sign a PDF', url: 'https://ark-sign.ark-am.com/sign-pdf' },
      { label: 'Read the guide', url: '#/blog/sign-pdf-without-uploading' },
      { label: 'Ark-Sign website', url: 'https://ark-sign.ark-am.com/' },
    ],
    sections: [
      {
        title: 'Everyday paperwork',
        paragraphs: [
          'We often received a PDF at Ark-am that just needed a signature and a reply. We made a tool to handle that task in a browser, or offline in the installed Android app. Documents and signatures stay on the device. We left out advertising and analytics SDKs.',
          'The signature is a visible mark for routine forms and acknowledgments. For documents that require identity checks, notarization or a certificate, follow the recipient’s process.',
        ],
      },
      {
        title: 'Signing a document',
        paragraphs: ['Open a PDF of up to 15 MB and 100 pages. For larger files, the file picker links to Ark-Compress.'],
        bullets: [
          'Draw on any page with a mouse, stylus or finger.',
          'Change the pen width, undo a stroke or clear a page.',
          'Move between pages to add initials, then save a separate copy and keep the original intact.',
        ],
        ...gallery('ark-sign', [
          ['web-home', 'Opening the PDF signing tool'],
          ['web-sign-pdf', 'Choosing a PDF on desktop'],
          ['mobile-sign-pdf', 'The signing tool in a mobile browser'],
          ['android-drawing', 'A handwritten mark on a sample form in Android'],
        ]),
      },
    ],
  },
  {
    slug: 'pebble-apps',
    title: 'Pebble Apps',
    description: 'Three small smartwatch apps for calls, sound settings and voice commands on a paired Android phone.',
    image: 'work/pebble-apps-cover.webp',
    links: [
      { label: 'All Pebble apps', url: 'https://apps.repebble.com/apps/dev/ark-am_4f730a52c778b612530490bf' },
      { label: 'Ark-Link compatibility', url: '#/projects/ark-link' },
      { label: 'Phone Dialer', url: 'https://apps.repebble.com/535ac1ed5b164fcbac2ddc85' },
      { label: 'Dialer companion APK', url: 'https://ark-am.s3.us-east-1.amazonaws.com/App_Pebble/phone-dialer-1.7.0-android.apk' },
      { label: 'Phone Sound Mode', url: 'https://apps.repebble.com/phone-sound-mode_a3e613e0ba964d40820b6b88' },
      { label: 'Sound companion APK', url: 'https://ark-am.s3.us-east-1.amazonaws.com/App_Pebble/phone-sound-mode-version-1.apk' },
      { label: 'Phone Voice Commands', url: 'https://apps.repebble.com/phone-voice-commands_d748d62b5c664410a7fd62bb' },
      { label: 'Voice companion APK', url: 'https://ark-am.s3.us-east-1.amazonaws.com/App_Pebble/phone-voice-commands-1.1.1-android.apk' },
      { label: 'Pebble watches', url: 'https://repebble.com/' },
    ],
    sections: [
      {
        title: 'A shortcut on your wrist',
        paragraphs: [
          'Each app handles one task that would otherwise mean reaching for a phone. Newer versions use Ark-Link. Earlier releases use the separate Android companion downloads.',
          'All three support Pebble Time, Time Steel, Time Round, Pebble 2, Pebble 2 Duo, Time 2 and Round 2. The dialer and sound controls also support the original Pebble and Pebble Steel. We welcome feedback on models we haven’t tested yet.',
        ],
      },
      {
        title: 'Phone Dialer',
        paragraphs: [
          'Choose a favorite, browse contacts or pick from the last 100 calls. You can enter an international number on the keypad and confirm it before the paired phone places the call.',
          'Use physical buttons on every model, or touch controls on Time 2 and Round 2. Choose a light or dark theme and arrange the menu to suit you.',
        ],
        ...gallery('pebble-apps', [['dialer', 'Phone Dialer on a Pebble watch']]),
      },
      {
        title: 'Phone Sound Mode',
        paragraphs: [
          'Hold the assigned watch button to open the app, then press the middle button to switch to vibrate. You can also select normal or silent. The Android companion handles the permission needed to change the system setting.',
        ],
        ...gallery('pebble-apps', [['sound', 'Ringer modes on a Pebble watch']]),
      },
      {
        title: 'Phone Voice Commands',
        paragraphs: [
          'Speak a command, check the transcription and confirm it. One vibration means success and two mean the command failed. Pebble’s phone app handles dictation and the phone executes the command locally. Our servers never receive it.',
          'The phone may block background commands when locked. Waking or unlocking the phone and checking the companion’s background permissions can help.',
        ],
        bullets: [
          'Make calls, send messages and start navigation. Contacts are matched by full name.',
          'Set alarms or timers, control playback and volume, toggle the flashlight or open an app.',
          'Say “Help” for examples on the watch.',
        ],
        ...gallery('pebble-apps', [['voice', 'A voice command on a Pebble watch']]),
      },
    ],
  },
  {
    slug: 'ark-board',
    title: 'Ark-Board',
    description: 'A shared project board for assigning tasks, organizing files and following handoffs on desktop or mobile.',
    image: 'work/ark-board-cover.webp',
    links: [
      { label: 'Open Ark-Board', url: 'https://ark-board.ark-am.com/' },
      googlePlay('arkboard'),
      { label: 'Trello', url: 'https://trello.com/' },
    ],
    sections: [
      {
        title: 'From DragToDone to Ark-Board',
        paragraphs: [
          'Trello covered our needs for free, so we put off an internal project we expected to take a year. A break between projects gave us another chance. With help from Claude, we built our own version in a little over two weeks.',
          'The result gives us control over layouts, file attachments and sharing. A teammate can share a whole board or just one card.',
        ],
      },
      {
        title: 'How the team works',
        paragraphs: ['An invited team sees the same workspace on a phone, tablet or desktop.'],
        bullets: [
          'Drag cards between columns as work progresses.',
          'Keep the owner, priority, deadline, notes and files with the task.',
          'Check who owns the next step before handing a card over.',
        ],
        ...gallery('ark-board', [
          ['screen-landing', 'Ark-Board landing page'],
          ['screen-dashboard', 'Project dashboard'],
          ['screen-board', 'A board with task cards'],
          ['screen-task', 'Individual card details'],
        ]),
      },
    ],
  },
  {
    slug: 'health-trek',
    title: 'HealthTrek',
    description: 'A healthcare platform in Bangladesh that connects patients with doctors and coordinates travel for treatment abroad.',
    image: 'work/health-trek-cover.webp',
    links: [{ label: 'Visit HealthTrek', url: 'https://healthtrek.com.bd/' }],
    sections: [
      {
        title: 'From booking to arrival',
        paragraphs: [
          'HealthTrek helps patients in rural areas and cities find providers across Bangladesh and neighboring countries. For a trip abroad, the team coordinates hospitals, visas, hotels and airport transfers. Telemedicine appointments give patients another way to connect with a doctor.',
        ],
      },
      {
        title: 'Services and content management',
        paragraphs: ['We built a content management system so the HealthTrek team can maintain doctor profiles, treatment information and patient records in one place.'],
        bullets: [
          'Patients create an account and submit documents for their case.',
          'A directory lets patients compare hospitals, find doctors and book remote appointments.',
          'Staff update pages, treatment descriptions, health reports and educational articles on chronic conditions.',
        ],
        ...gallery('health-trek', [
          [1, 'Hospital directory'],
          [2, 'Doctor profiles and search'],
          [3, 'Treatment categories'],
          [4, 'Hotel and airport transfer information'],
        ]),
      },
    ],
  },
  {
    slug: 'ark-compress',
    title: 'Ark-Compress',
    description: 'A free tool for making images, videos, MP3s and PDFs smaller on the web and Android.',
    image: 'work/ark-compress-cover.webp',
    links: [
      { label: 'Open Ark-Compress', url: 'https://ark-compress.ark-am.com/' },
      googlePlay('arkcompress'),
      { label: 'Ark-Compress privacy policy', url: 'https://ark-compress.ark-am.com/privacy' },
    ],
    sections: [
      {
        title: 'A free community tool',
        paragraphs: [
          'We wanted a quick way to reduce image sizes while keeping fine details visible. Our team covered development time and domain costs so the website could stay free. An Android release followed.',
          'With local compression, the file stays on your device. Choosing server compression sends the selected file to Ark-Compress for processing.',
        ],
      },
      {
        title: 'From file picker to download',
        paragraphs: ['The same simple controls handle a range of image formats. Choose compression settings, compare file sizes and download a single result or collect a batch in a ZIP file.'],
        ...gallery('ark-compress', [
          ['web', 'Desktop file picker and compression settings'],
          ['batch', 'Two images ready to download together'],
          ['mobile', 'File picker in a mobile browser'],
          ['android', 'On-device compression controls on Android'],
        ]),
      },
    ],
  },
  {
    slug: 'ark-am-website',
    title: 'Ark-am Website',
    description: 'Our first official website, designed and built by the two people who started Ark-am.',
    image: 'work/ark-am-website-cover.webp',
    links: [{ label: 'Visit the first site', url: 'https://ark-am-v1.netlify.app/' }],
    sections: [
      {
        title: 'The first version',
        paragraphs: [
          'We wanted people to see what a two-person company could build together. We planned the structure, made the designs and wrote the code ourselves, keeping each page simple to navigate and quick to load.',
          'That early site gave us our first way to share the work. The next version kept the same care for the details and gave the company a more expressive look.',
        ],
        ...gallery('ark-am-website', [
          [1, 'Early page designs in the design editor'],
          [2, 'An early mobile layout'],
          [3, 'The original blog index'],
          [4, 'Desktop and phone page layouts'],
        ]),
      },
      {
        title: 'Equipment',
        paragraphs: ['We used a 2020 MacBook Air, a Lenovo all-in-one desktop, a Sony NEX-3 camera and a Lenovo Tab P11 Pro.'],
        ...gallery('ark-am-website', [
          ['macbook', '2020 MacBook Air'],
          ['lenovo', 'Lenovo all-in-one desktop'],
          ['sony', 'Sony NEX-3 camera'],
          ['tablet', 'Lenovo Tab P11 Pro'],
        ]),
      },
      {
        title: 'Libraries and tools',
        paragraphs: ['We used React and Next.js for the site, Tailwind CSS for styling and GitHub to manage the code.'],
        ...gallery('ark-am-website', [
          ['react', 'React'],
          ['next', 'Next.js'],
          ['tailwind', 'Tailwind CSS'],
        ]),
      },
    ],
  },
]
