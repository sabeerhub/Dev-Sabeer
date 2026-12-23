import { Project, BlogPost } from './types';

export const PROJECTS: Project[] = [
  {
    "id": "submitiv",
    "path": "/projects/submitiv",
    "title": "Submitiv",
    "tagline": "Deadline controlled submission with proof",
    "description": "Submitiv is a submission platform for students and lecturers. Students submit before the deadline and get proof. After the deadline, the link closes.",
    "category": "Education",
    "featured": true,
    "metaTitle": "Submitiv | Project by Mustapha Abdulsalam (Sabeer)",
    "metaDesc": "Submitiv by Mustapha Abdulsalam (Sabeer), frontend developer and AI builder in Nigeria. Deadline controlled submission with proof.",
    "problem": "Assignments get lost in chats and email, and deadlines turn into arguments. Lecturers need every file in one place, and students need proof they submitted on time.",
    "architecture": [
      "Next.js web app with a clean student and lecturer flow.",
      "Supabase for accounts, courses and submission records.",
      "Deadline rules checked on the server, not only in the browser.",
      "Quizy for simple quizzes inside the same platform."
    ],
    "features": [
      "Deadline controlled submission links.",
      "Proof of submission for students.",
      "Lecturer view of every submission in one place.",
      "Quizy quizzes with publish and draft states."
    ],
    "systemFlow": "A lecturer creates a course and an assignment with a deadline. Students open the link, submit their work, and receive proof. When the deadline passes, the link stops accepting submissions.",
    "security": [
      "Accounts and roles separate students from lecturers.",
      "Deadline checks run on the server.",
      "Private owner access is never shown in public pages."
    ],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS"
    ],
    "stats": [
      {
        "label": "Status",
        "value": "Live"
      },
      {
        "label": "Live site",
        "value": "submitive.vercel.app"
      },
      {
        "label": "Built for",
        "value": "Students and lecturers"
      }
    ]
  },
  {
    "id": "qovu",
    "path": "/projects/qovu",
    "title": "Qovu",
    "tagline": "Lecturer attendance without paper",
    "description": "Qovu makes lecturer attendance simple. The lecturer starts a class session, students check in, and the class list is ready.",
    "category": "Education",
    "featured": true,
    "metaTitle": "Qovu | Project by Mustapha Abdulsalam (Sabeer)",
    "metaDesc": "Qovu by Mustapha Abdulsalam (Sabeer), frontend developer and AI builder in Nigeria. Lecturer attendance without paper.",
    "problem": "Paper attendance wastes class time and gets lost. Lecturers need a fast class list they can trust.",
    "architecture": [
      "Next.js web app for lecturers and students.",
      "Supabase for class sessions and attendance records.",
      "Simple unit and lecture session flow, in plain words."
    ],
    "features": [
      "Start a class session in seconds.",
      "Students check in from their phones.",
      "Ready class list after the session."
    ],
    "systemFlow": "The lecturer starts a session for a unit and lecture. Students check in during class. Qovu builds the class list from the check-ins.",
    "security": [
      "Lecturer accounts control their own sessions.",
      "Attendance records stay tied to the right session."
    ],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS"
    ],
    "stats": [
      {
        "label": "Status",
        "value": "Live"
      },
      {
        "label": "Live site",
        "value": "qovu.vercel.app"
      },
      {
        "label": "Built for",
        "value": "Lecturers and students"
      }
    ]
  },
  {
    "id": "devsknot",
    "path": "/projects/devsknot",
    "title": "DevsKnot",
    "tagline": "Builders, tied together",
    "description": "DevsKnot helps builders connect, show real projects and review each other with proof. Connection first, honest review from real builders.",
    "category": "Community",
    "featured": true,
    "metaTitle": "DevsKnot | Project by Mustapha Abdulsalam (Sabeer)",
    "metaDesc": "DevsKnot by Mustapha Abdulsalam (Sabeer), frontend developer and AI builder in Nigeria. Builders, tied together.",
    "problem": "Builders need trust, not another empty profile. Portfolios alone do not prove work, and feedback from strangers is often empty.",
    "architecture": [
      "Next.js app with feed, projects, groups and profiles.",
      "Supabase for data and row level security.",
      "Firebase for sign in and notifications.",
      "Premium plans decided on the server, never in the browser."
    ],
    "features": [
      "Builder profiles with real projects.",
      "Feed, posts, comments and groups.",
      "Project showcase and peer review.",
      "Notifications and milestones."
    ],
    "systemFlow": "A builder joins, completes a profile, posts real work, and connects with other builders. Reviews and feedback attach to real projects, so trust grows from proof.",
    "security": [
      "Row level security on user data.",
      "Server decides plan, price and permission.",
      "No fake badges or fake premium."
    ],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Firebase"
    ],
    "stats": [
      {
        "label": "Status",
        "value": "Live preview"
      },
      {
        "label": "Live site",
        "value": "devsknot.vercel.app"
      },
      {
        "label": "Built for",
        "value": "Builders everywhere"
      }
    ]
  },
  {
    "id": "ask",
    "path": "/projects/ask",
    "title": "Ask",
    "tagline": "Ask me anything, anonymously",
    "description": "Ask gives you a personal link where anyone can send anonymous questions, and you answer in public.",
    "category": "Social",
    "featured": false,
    "metaTitle": "Ask | Project by Mustapha Abdulsalam (Sabeer)",
    "metaDesc": "Ask by Mustapha Abdulsalam (Sabeer), frontend developer and AI builder in Nigeria. Ask me anything, anonymously.",
    "problem": "People want honest answers without fear, and creators want questions from their audience in one inbox.",
    "architecture": [
      "Next.js app with personal ask links.",
      "Inbox, message detail and public answers.",
      "Report and safety flow for abuse."
    ],
    "features": [
      "Claim your personal link.",
      "Receive anonymous questions.",
      "Answer in public from your inbox."
    ],
    "systemFlow": "You claim your link and share it. Anyone can send a question without an account. Questions land in your inbox, and you choose what to answer.",
    "security": [
      "Anonymous senders never see your private details.",
      "Report flow for abusive messages."
    ],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],
    "stats": [
      {
        "label": "Status",
        "value": "Live"
      },
      {
        "label": "Live site",
        "value": "ask-x.vercel.app"
      },
      {
        "label": "Built for",
        "value": "Creators and friends"
      }
    ]
  },
  {
    "id": "connectcall-pro",
    "path": "/projects/connectcall-pro",
    "title": "ConnectCall Pro",
    "tagline": "Real time calls, simple connection",
    "description": "ConnectCall Pro is a real time communication project built for clear, direct connection between people in the browser.",
    "category": "Real-Time Systems",
    "featured": false,
    "metaTitle": "ConnectCall Pro | Project by Mustapha Abdulsalam (Sabeer)",
    "metaDesc": "ConnectCall Pro by Mustapha Abdulsalam (Sabeer), frontend developer and AI builder in Nigeria. Real time calls, simple connection.",
    "problem": "Calling should be simple. Real time audio and video in the browser is hard because of network differences and session setup.",
    "architecture": [
      "TypeScript real time communication code.",
      "WebRTC peer connection for media.",
      "Signalling to connect two peers."
    ],
    "features": [
      "Browser based real time calls.",
      "Direct peer media with WebRTC.",
      "Open source code on GitHub."
    ],
    "systemFlow": "Two people join, signalling exchanges connection details, and WebRTC opens a direct media channel between their browsers.",
    "security": [
      "Media travels peer to peer with WebRTC encryption.",
      "No call content stored on a server."
    ],
    "techStack": [
      "TypeScript",
      "WebRTC",
      "React"
    ],
    "stats": [
      {
        "label": "Status",
        "value": "Open source"
      },
      {
        "label": "Code",
        "value": "github.com/sabeerhub"
      },
      {
        "label": "Built for",
        "value": "Real time connection"
      }
    ]
  },
  {
    "id": "hush",
    "path": "/projects/hush",
    "title": "HUSH",
    "tagline": "Before you present, calm your heartbeat",
    "description": "HUSH is an Android app that uses the camera to read breathing and heartbeat, then tells you to calm down or start. Built for the Presage challenge and published on DEV.",
    "category": "Android",
    "featured": false,
    "metaTitle": "HUSH | Project by Mustapha Abdulsalam (Sabeer)",
    "metaDesc": "HUSH by Mustapha Abdulsalam (Sabeer), frontend developer and AI builder in Nigeria. Before you present, calm your heartbeat.",
    "problem": "Before you present, your heart runs fast. You need one clear signal: calm down, or you can start.",
    "architecture": [
      "Android app written in Kotlin.",
      "Presage SmartSpectra reads breathing and heartbeat from the camera.",
      "One screen: breathing on the left, heartbeat on the right."
    ],
    "features": [
      "Live breathing and heartbeat from your camera.",
      "One clear message: calm down, or you can start.",
      "No account, no cloud saving."
    ],
    "systemFlow": "You face the camera in good light. HUSH reads your breathing and heartbeat, then shows one honest message so you know when you are ready to present.",
    "security": [
      "Camera signals are processed for the session only.",
      "No medical claims. HUSH is a calm coach, not a doctor."
    ],
    "techStack": [
      "Android",
      "Kotlin",
      "Presage SmartSpectra"
    ],
    "stats": [
      {
        "label": "Status",
        "value": "Published"
      },
      {
        "label": "Story",
        "value": "dev.to/sabeer"
      },
      {
        "label": "Built for",
        "value": "Presenters and students"
      }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    "id": "hush-calm-your-heartbeat",
    "title": "HUSH: Before You Present, Calm Your Heartbeat",
    "date": "December 22, 2026",
    "readTime": "4 min read",
    "excerpt": "I built HUSH, an Android app that reads breathing and heartbeat from the camera and tells you to calm down or start.",
    "content": "Before you present, your heart runs fast. I wanted one clear signal, not a dashboard.\n\n### One screen\nHUSH shows breathing on the left and heartbeat on the right. The system alone says calm down, or you can start.\n\n### Real proof\nI tested HUSH on my own phone. It read 7 breaths and 65 beats in good light. No fake demo, no medical claim.\n\n### What I learned\nSimple wins. One screen, one message, honest numbers. That is the standard I now use for every product.",
    "tags": [
      "Android",
      "Kotlin",
      "Presage",
      "HUSH"
    ]
  },
  {
    "id": "building-submitiv-deadline-submission",
    "title": "Building Submitiv: Deadline Controlled Submission",
    "date": "December 20, 2026",
    "readTime": "5 min read",
    "excerpt": "Assignments get lost and deadlines become arguments. Submitiv gives students proof and lecturers one clean class list.",
    "content": "Assignments get lost in chats and email. Then the argument starts: I sent it, I did not see it.\n\n### The rule\nSubmitiv is deadline controlled. Students submit before the deadline and get proof. After the deadline, the link closes.\n\n### Why server rules matter\nA deadline checked only in the browser is not a deadline. The server decides, so the rule is the same for everyone.\n\n### Simple first\nOne flow for students, one view for lecturers, every file in one place.",
    "tags": [
      "Next.js",
      "Supabase",
      "Education",
      "Submitiv"
    ]
  },
  {
    "id": "how-i-think-as-frontend-developer-2026",
    "title": "How I Think as a Frontend Developer in 2026",
    "date": "April 12, 2026",
    "readTime": "5 min read",
    "excerpt": "The mental models and design principles behind clean, fast, honest interfaces.",
    "content": "Frontend work is not only markup. It is speed, clarity and trust on real phones with real networks.\n\n### Minimal and honest\nGenerous whitespace, strong typography and no fake numbers. If a screen needs decoration to look good, the design is weak.\n\n### Performance is respect\nMany users are on low end phones and poor internet. Fast pages and small bundles respect their time and data.\n\n### Ship in public\nI build in public and let real users prove the work. That is how Mustapha Abdulsalam (Sabeer) builds.",
    "tags": [
      "Frontend Design",
      "React",
      "Performance",
      "Personal Brand"
    ]
  }
];
