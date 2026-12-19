// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  // Colour theme: "green" | "terracotta" | "teal"
  // (preview any of them with ?theme=terracotta in the URL)
  theme: "terracotta",
  name: "Mohamad Syafiq Syahmil",
  fullName: "Mohamad Syafiq Syahmil bin Mat Julih",
  shortName: "Syafiq",
  initials: "SS",
  role: "IT (Business Computing) Student",
  // Hero headline — the last word types itself in from rotatingWords
  headline: "I turn complex problems into solutions people",
  rotatingWords: ["use", "love", "trust", "understand"],
  tagline:
    "Final-year Business Computing student at Universiti Malaysia Sabah, passionate about software development, artificial intelligence and data analytics. I build digital solutions that address real-world challenges and create meaningful impact.",
  // Lanyard ID card
  cardRole: "IT Student",
  cardBack: ["Digital Solutions", "Data Analytics", "AI Apps", "Software Development", "Project Management"],
  cardId: "UMSKAL · BI23",
  location: "Kota Kinabalu, Sabah, Malaysia",
  email: "syafiqsyahmil0405@gmail.com",
  phone: "014-371 9005",
  phoneLink: "tel:+60143719005",
  linkedin: "https://www.linkedin.com/in/mohamad-syafiq-syahmil-b6a452296/",
  // TODO: add your GitHub URL (leave "" to hide the button)
  github: "https://github.com/Syahmil04",
  resume: "/resume.pdf",
  // Put a photo at public/profile.jpg and set this to "/profile.jpg"
  photo: "/profile.jpg",
  availability: "Open to internship opportunities",
};

export const stats = [
  { value: "3.80", label: "Current CGPA" },
  { value: "8×", label: "Dean's Award" },
  { value: "6", label: "Projects" },
  { value: "6", label: "Certifications" },
];

export const about = [
  "I'm a final-year Bachelor of Information Technology (Hons.) Business Computing student at Universiti Malaysia Sabah Kampus Antarabangsa Labuan (UMSKAL) and a Biasiswa Kerajaan Negeri Sabah (BKNS) scholar, passionate about bridging business and technology to create meaningful digital solutions.",
  "My interests lie in software development, artificial intelligence, data analytics and digital transformation. From independently developing an AI-powered learning application to contributing to IoT solutions and community-based digital platforms, I enjoy transforming ideas into practical solutions. I am particularly interested in the entire development lifecycle, from requirements analysis and system design to implementation, testing and continuous improvement.",
  "Beyond technology, my experiences as an exam invigilator, courier dispatcher, e-hailing driver and community programme facilitator have strengthened my adaptability, communication, teamwork and ability to perform under pressure. I value continuous learning, professional integrity and taking ownership of my responsibilities, and I aspire to contribute to innovative, technology-driven initiatives that create lasting impact.",
];

export type ProjectDetails = {
  tagline: string;
  overview: string;
  team?: string;
  problem?: { intro: string; stats?: { value: string; label: string }[] };
  steps?: { title: string; text: string }[];
  features?: { title: string; text: string }[];
  hardware?: string[];
  specs?: { label: string; value: string }[];
  results?: { value: string; label: string }[];
  gallery?: { src: string; caption: string }[];
  // extra photo sections; wideFirst shows the first photo full width
  // phone: shows the screenshots as phone screens
  galleries?: { title: string; wideFirst?: boolean; phone?: boolean; items: { src: string; caption: string }[] }[];
  next?: string[];
};

export type Project = {
  title: string;
  subtitle: string;
  context: string;
  description: string;
  highlights: string[];
  tech: string[];
  award?: string;
  role?: string;
  // Optional: screenshot in /public/projects/..., live demo, repo
  image?: string;
  demo?: string;
  video?: string; // e.g. a YouTube link
  download?: string; // Android app download (APK) link
  imagePosition?: string; // which part of the image to show, e.g. "0% 0%" = top-left
  slug?: string; // with `details`, adds a "Read more" page at /projects/<slug>
  details?: ProjectDetails;
  repo?: string;
  accent: string; // tailwind gradient classes for the placeholder banner
};

export const featuredProjects: Project[] = [
  {
    title: "Chanang Hill",
    subtitle: "Interactive Tourism System",
    context: "IDCT 2.0 Competition · 2026",
    award: "Gold Medal & Best Community Transformation Award",
    role: "Project Manager & community liaison",
    description:
      "An interactive tourism website for Chanang Hill, Keningau, Sabah — promoting local tourism and supporting the community's digital transformation.",
    highlights: [
      "Online booking system, interactive trail maps and 360° virtual views",
      "Augmented Reality features and \"Nulu\", an AI-powered tour-guide chatbot",
      "Gathered requirements and ran testing directly with local stakeholders",
    ],
    tech: ["Web", "AR", "AI Chatbot", "360° Views", "Booking System"],
    image: "/projects/chanang-hill.jpg",
    demo: "https://www.chananghill.com/",
    accent: "from-emerald-500/30 via-teal-500/20 to-cyan-500/10",
    slug: "chanang-hill",
    details: {
      tagline: "Putting a community-run hill in rural Sabah on the digital map.",
      overview:
        "Built hand-in-hand with the Chanang Hill community in Keningau for the KPT–UNIMAS Innovate Digital Community Transformation (IDCT) 2.0 programme. We turned a much-loved local hiking spot into a complete digital experience — a website with booking, 3D trail maps, 360° checkpoints, an AI trail guide called Nulu, an AR mascot, e-certificates and a brand the community can grow with.",
      team: "Team of 5 (Beast Team) · UMSKAL",
      problem: {
        intro:
          "Chanang Hill stands 718 m above Keningau with three scenic trails and panoramic views — but the community had little online presence. Visitors struggled to find trail info, fees and what to expect, and the community had no digital channel to promote itself.",
      },
      steps: [
        { title: "Discover", text: "Met the Chanang Hill community on-site to understand their promotion and digitalisation challenges." },
        { title: "Build", text: "Developed the website with booking, 3D trail maps, 360° views, the Nulu AI chatbot, AR and e-certificates." },
        { title: "Test & improve", text: "Tested the platform with the community and refined it based on their feedback." },
        { title: "Showcase", text: "Presented at the Mini Showcase (26 Apr 2026) and the national Grand Showcase in Kota Samarahan, Sarawak (12–14 Jun 2026)." },
      ],
      features: [
        { title: "3D trail maps", text: "Interactive 3D maps for Trail A (5 km jungle), Trail B (3.5 km jungle) and Trail C (3 km road), with difficulty and duration." },
        { title: "360° checkpoints", text: "Walk the trail before you go with 360° panoramas at every checkpoint." },
        { title: "Nulu — AI trail guide", text: "A chatbot that answers questions about trails, opening hours, entry fees and what to bring." },
        { title: "Augmented Reality", text: "Bring Nulu the fox mascot into the real world through an AR experience." },
        { title: "Booking & e-certificates", text: "Online hike booking and a certificate of completion sent to hikers by email." },
        { title: "Brand & merchandise", text: "A fox-mascot identity with tees, totes, pins and stickers the community can sell." },
      ],
      results: [
        { value: "Gold", label: "overall medal at IDCT 2.0 (national level)" },
        { value: "Best", label: "Community Transformation Award" },
        { value: "3", label: "trails mapped in 3D and 360°" },
      ],
      galleries: [
        {
          title: "The platform",
          items: [
            { src: "/projects/chanang/trail-map-3d.jpg", caption: "Trails & Map — interactive 3D trail map" },
            { src: "/projects/chanang/checkpoints-360.jpg", caption: "360° checkpoints along the trail" },
            { src: "/projects/chanang/nulu-chatbot.jpg", caption: "Nulu — AI trail guide chatbot" },
            { src: "/projects/chanang/nulu-ar.jpg", caption: "Nulu in Augmented Reality" },
          ],
        },
        {
          title: "Showcase & recognition",
          wideFirst: true,
          items: [
            { src: "/projects/chanang/award.jpg", caption: "Gold Medal & Best Community Transformation Award — IDCT 2.0 closing ceremony, 14 Jun 2026" },
            { src: "/projects/chanang/booth.jpg", caption: "Our booth at the IDCT 2.0 Grand Showcase, Kota Samarahan" },
            { src: "/projects/chanang/mini-showcase.jpg", caption: "Presenting at the Mini Showcase" },
            { src: "/projects/chanang/trail-survey.jpg", caption: "Surveying the trail at the summit" },
          ],
        },
        {
          title: "Brand & merchandise",
          wideFirst: true,
          items: [
            { src: "/projects/chanang/merch-tshirt.jpg", caption: "\"Wild Heart of Borneo\" tee" },
            { src: "/projects/chanang/merch-tote.jpg", caption: "Tote bag" },
            { src: "/projects/chanang/merch-pins.jpg", caption: "Pin set" },
            { src: "/projects/chanang/merch-stickers.jpg", caption: "Sticker pack" },
          ],
        },
      ],
      next: [
        "Track website visitors, chatbot conversations and feature usage to measure impact",
        "Keep content updated after the competition",
        "Train the community to manage the platform themselves",
        "Longer community engagement for a fuller impact assessment",
      ],
    },
  },
  {
    title: "FloatIQ",
    subtitle: "Smart Life Jacket SOS System",
    context: "IT32703 Project · INNOVATIOT 2026",
    award: "Best Project Award — 1st Place",
    role: "Project Manager",
    description:
      "An IoT smart life jacket that detects water immersion, tracks GPS location and fires real-time SOS alerts to rescuers.",
    highlights: [
      "ESP32 with water-detection sensors, GPS tracking and SOS button",
      "Real-time alerts via Telegram Bot and device monitoring on Blynk IoT",
      "Web-based Rescue Command Dashboard for incident tracking & analytics",
    ],
    tech: ["ESP32", "Arduino IDE", "GPS", "Telegram Bot", "Blynk IoT"],
    image: "/projects/floatiq-jacket.png",
    imagePosition: "50% 45%",
    video: "https://www.youtube.com/watch?v=N3YUNYIAbyM",
    accent: "from-sky-500/30 via-blue-500/20 to-indigo-500/10",
    slug: "floatiq",
    details: {
      tagline: "A clip-on device that turns any life jacket into a smart SOS beacon.",
      overview:
        "FloatIQ attaches to any life jacket. The moment it detects water submersion — or the wearer presses the SOS button — it sends an instant alert with live GPS coordinates to rescuers, so a person overboard can be found in minutes instead of hours.",
      team: "Team of 6 · UMSKAL",
      problem: {
        intro:
          "Small-vessel crews are among the most exposed people at sea, yet most still rely on life jackets with no way to call for help.",
        stats: [
          { value: "61", label: "deaths in the Malacca Strait in 2015 — only 20 rescued (MMEA)" },
          { value: "~30%", label: "of 250+ Southeast Asian maritime incidents (2007–2017) involved small vessels (RSIS)" },
          { value: "10–15 min", label: "of rescue delay sharply increases fatalities among 50,000+ small-vessel crews" },
        ],
      },
      steps: [
        { title: "Detect", text: "A float sensor detects submersion automatically, or the wearer presses the manual SOS button." },
        { title: "Locate", text: "The ESP32 reads the wearer's position from the NEO-6M GPS module." },
        { title: "Alert", text: "An SOS message with a Google Maps link is sent to a Telegram bot over Wi-Fi in under 3 seconds." },
        { title: "Rescue", text: "Rescuers track the live location on the Blynk dashboard and the Rescue Command web dashboard." },
      ],
      features: [
        { title: "Dual activation", text: "Water-triggered auto alert plus a manual SOS button for redundancy." },
        { title: "Clip-on design", text: "Removable buckle mount fits any life jacket — fishing boats, ferries, recreational vessels." },
        { title: "Real-time tracking", text: "Live GPS map, GPS-lock indicator and float indicator on the Blynk app." },
        { title: "Rescue Command dashboard", text: "Web dashboard for incident tracking, alert archive and analytics." },
      ],
      hardware: [
        "ESP32 (Wi-Fi)",
        "NEO-6M GPS",
        "Float sensor",
        "Manual SOS button",
        "Buzzer",
        "Status LEDs (green idle / red alert)",
        "3.7V 2000mAh Li-Po battery",
        "Buck-boost converter",
        "USB Type-C charging",
        "IP66 waterproof enclosure",
      ],
      specs: [
        { label: "Size", value: "11.5 × 11.5 × 6.0 cm" },
        { label: "Weight", value: "150 g" },
        { label: "Battery", value: "2000mAh Li-Po · up to 12 h" },
        { label: "Communication", value: "Wi-Fi (ESP32)" },
        { label: "Waterproofing", value: "IP66" },
        { label: "Software", value: "Blynk · Telegram Bot" },
      ],
      results: [
        { value: "< 3 s", label: "from trigger to SOS alert" },
        { value: "~ meters", label: "GPS accuracy of reported location" },
        { value: "< 1 min", label: "estimated response time, down from ~10 min" },
      ],
      gallery: [
        { src: "/projects/floatiq-command-center.png", caption: "Rescue Command — live beacon broadcasts & critical warnings" },
        { src: "/projects/floatiq-alert-archive.png", caption: "Alert Archive — incident history with resolve / false-alarm controls" },
        { src: "/projects/floatiq.png", caption: "Analytics — trigger sources, incident timeline & response metrics" },
      ],
      next: [
        "IP67+ rating and corrosion-resistant materials",
        "LoRa and Iridium satellite links for coverage beyond Wi-Fi",
        "Time-debounce on the float sensor to cut false alarms",
        "Heart-rate, temperature and pressure sensors",
      ],
    },
  },
  {
    title: "OptiLearn",
    subtitle: "AI-Powered Learning App with Learning Analytics",
    context: "IE33002 Final Year Project",
    award: "Mobile Application Excellence Award",
    role: "Solo developer",
    description:
      "A mobile learning app that turns lecture notes into study material with AI, and uses analytics to help students understand and predict their performance.",
    highlights: [
      "Upload PDF notes (scanned ones too, via OCR) and generate summaries, flashcards, mind maps and quizzes with Google Gemini",
      "Learning analytics: subject mastery, weak topics, score forecast and a PDF performance report",
      "Admin panel to monitor the class, set targets and assign revision",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Google Gemini", "Android Studio"],
    image: "/projects/optilearn-cover.jpg",
    imagePosition: "50% 45%",
    download: "https://drive.google.com/file/d/1oFH8LXAf8UBOIuISviGhVHpHabNC3pwq/view?usp=drive_link",
    accent: "from-violet-500/30 via-fuchsia-500/20 to-pink-500/10",
    slug: "optilearn",
    details: {
      tagline: "Turn passive PDF notes into active learning — with AI study tools and analytics that show you where to improve.",
      overview:
        "OptiLearn is an Android app that turns lecture notes into active study material. Students upload a PDF — even a scanned one, read with OCR — and Google Gemini generates a summary, flashcards, a mind map and a quiz in seconds. Learning analytics then show subject and chapter mastery, weak topics and a forecast of the next quiz score, while an admin panel lets lecturers spot struggling students and assign revision.",
      team: "Solo Final Year Project · UMSKAL",
      problem: {
        intro: "Students rely more and more on PDF lecture notes, but three things hold them back:",
        stats: [
          { value: "Passive", label: "Most students just read their notes, which leads to low understanding and poor retention." },
          { value: "Slow", label: "Making summaries and revision material by hand takes time away from actually studying." },
          { value: "Blind", label: "Without clear feedback, students can't tell which topics they're weak in." },
        ],
      },
      steps: [
        { title: "Upload", text: "Upload a PDF lecture note. Text is extracted directly, with automatic OCR for scanned pages." },
        { title: "Generate", text: "Gemini creates a summary, flashcards, a mind map and a quiz — focused on the topics you choose." },
        { title: "Practise", text: "Study with flashcards and mind maps, then take quizzes with fair marking and instant feedback." },
        { title: "Improve", text: "Analytics show mastery, weak topics and a score forecast; download a PDF progress report." },
      ],
      features: [
        { title: "AI study tools", text: "Summaries, flashcards, mind maps (with an AI-generated picture) and quizzes from your own notes." },
        { title: "Personalised focus", text: "Set a focus for each material and pick weak topics so the AI targets what you need." },
        { title: "Learning analytics", text: "Subject and chapter mastery, weak-spot detection, score forecasting and study streaks." },
        { title: "Performance report", text: "Pick a date range and export a PDF report of scores, targets and what to revise next." },
        { title: "Admin dashboard", text: "Detect struggling or inactive students, set subject targets, see most-missed topics and assign revision." },
        { title: "Fast & reliable AI", text: "Model chosen per task after a speed test — a 10-question quiz went from ~17.5 s to ~4.4 s." },
      ],
      specs: [
        { label: "Platform", value: "Android (Flutter)" },
        { label: "AI", value: "Google Gemini API" },
        { label: "Backend", value: "Firebase Auth · Cloud Firestore" },
        { label: "PDF input", value: "Text extraction + OCR" },
        { label: "Method", value: "Extreme Programming · 19 iterations" },
        { label: "Users", value: "Students & administrators" },
      ],
      results: [
        { value: "96", label: "SUS usability score (benchmark: 68)" },
        { value: "4.84/5", label: "overall user acceptance (UAT)" },
        { value: "~4 s", label: "to generate a 10-question quiz" },
      ],
      galleries: [
        {
          title: "Study tools",
          phone: true,
          items: [
            { src: "/projects/optilearn/study-hub.jpg", caption: "Study hub" },
            { src: "/projects/optilearn/summary.jpg", caption: "AI summary" },
            { src: "/projects/optilearn/flashcards.jpg", caption: "Flashcards" },
            { src: "/projects/optilearn/mind-map.jpg", caption: "Mind map" },
            { src: "/projects/optilearn/quiz.jpg", caption: "Quiz with instant feedback" },
            { src: "/projects/optilearn/quiz-result.jpg", caption: "Quiz result" },
          ],
        },
        {
          title: "Learning analytics",
          phone: true,
          items: [
            { src: "/projects/optilearn/analytics-overview.jpg", caption: "Progress overview" },
            { src: "/projects/optilearn/analytics-forecast.jpg", caption: "Score forecast" },
            { src: "/projects/optilearn/analytics-weak-spots.jpg", caption: "Weak spots by subject" },
            { src: "/projects/optilearn/performance-report.jpg", caption: "PDF performance report" },
          ],
        },
        {
          title: "Admin panel",
          phone: true,
          items: [
            { src: "/projects/optilearn/admin-overview.jpg", caption: "Class overview" },
            { src: "/projects/optilearn/admin-learning.jpg", caption: "Subject performance & targets" },
            { src: "/projects/optilearn/admin-activity.jpg", caption: "Student activity" },
          ],
        },
        {
          title: "Architecture",
          wideFirst: true,
          items: [{ src: "/projects/optilearn/architecture.jpg", caption: "Flutter app · Firebase · Google Gemini AI engine" }],
        },
        {
          title: "Recognition",
          wideFirst: true,
          items: [
            { src: "/projects/optilearn/award-stage.png", caption: "Receiving the Mobile Application Excellence Award — FCI Innovation Showcase 2026, Dewan Theatrette UMSKAL, 16 Dec 2026" },
            { src: "/projects/optilearn/award-certificate.png", caption: "Certificate of Achievement — Faculty of Computing & Informatics, UMS" },
          ],
        },
      ],
      next: [
        "iOS version from the same Flutter code",
        "Server-side back end and Firestore security rules to protect data and the API key",
        "Offline study with saved summaries, flashcards and quizzes",
        "More languages and two-way chat with the lecturer",
      ],
    },
  },
];

export const otherProjects: Project[] = [
  {
    title: "CareHub",
    subtitle: "Healthcare Appointment & Patient Management",
    context: "IE32503 Project · Project Lead",
    description:
      "Led planning and team coordination for an appointment and patient-management system for Pusat Rawatan Warga (PRW) UMSKAL, including doctor dashboards, admin tools, notifications and a proposed AI health assistant.",
    highlights: [],
    tech: ["Project Management", "Systems Analysis", "AI Assistant"],
    accent: "from-rose-500/30 to-orange-500/10",
  },
  {
    title: "PartyPlantIt",
    subtitle: "Online Event Booking System",
    context: "IT22403 Project",
    description:
      "Event booking platform with registration, online payments, ticket generation and admin management, backed by a relational MySQL database I designed.",
    highlights: [],
    tech: ["PHP", "MySQL", "Database Design"],
    accent: "from-amber-500/30 to-yellow-500/10",
  },
  {
    title: "AUMS Feed",
    subtitle: "University News & Information Portal",
    context: "CK0025 FYP · 1st Runner Up, AGTM 2023",
    description:
      "A news portal centralising announcements for PPST UMS Kota Kinabalu, with news management, search, categories and comment moderation.",
    highlights: [],
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    accent: "from-lime-500/30 to-emerald-500/10",
  },
];

// Logos live in public/icons/<icon>.svg
export const techIcons: Record<string, string> = {
  Python: "python",
  PHP: "php",
  Dart: "dart",
  JavaScript: "javascript",
  HTML: "html5",
  CSS: "css3",
  SQL: "mysql",
  "C++": "cplusplus",
  Flutter: "flutter",
  Laravel: "laravel",
  Firebase: "firebase",
  "Cloud Firestore": "firebase",
  Vercel: "vercel",
  XAMPP: "xampp",
  "Arduino IDE": "arduino",
  ESP32: "arduino",
  MySQL: "mysql",
  "VS Code": "vscode",
  "Android Studio": "androidstudio",
  Figma: "figma",
  Canva: "canva",
  "Power BI": "powerbi",
  Hadoop: "hadoop",
  "Google Colab": "googlecolab",
  ProjectLibre: "projectlibre",
  Excel: "excel",
  "Draw.io": "diagramsdotnet",
  "Telegram Bot": "telegram",
};

export const skills = [
  {
    group: "Languages",
    items: ["Python", "PHP", "Dart", "JavaScript", "HTML", "CSS", "SQL", "C++"],
  },
  {
    group: "Frameworks & Platforms",
    items: ["Flutter", "Laravel", "Firebase", "Vercel", "XAMPP", "Arduino IDE"],
  },
  {
    group: "Databases",
    items: ["MySQL", "Cloud Firestore"],
  },
  {
    group: "Tools",
    items: ["VS Code", "Android Studio", "Google Colab", "Draw.io"],
  },
  {
    group: "Design",
    items: ["Figma", "Canva"],
  },
  {
    group: "Data & Business",
    items: ["Power BI", "Hadoop", "Excel", "ProjectLibre"],
  },
];

// icon names map to the small icon set in components/sections.tsx
export const softSkills = [
  {
    group: "Design & analysis",
    items: [
      { name: "UI/UX Prototyping", icon: "pen" },
      { name: "Wireframing", icon: "layout" },
      { name: "Database Design", icon: "database" },
      { name: "Systems Analysis", icon: "flow" },
    ],
  },
  {
    group: "How I work",
    items: [
      { name: "Communication", icon: "chat" },
      { name: "Teamwork", icon: "users" },
      { name: "Problem Solving", icon: "bulb" },
      { name: "Time Management", icon: "clock" },
      { name: "Adaptability", icon: "refresh" },
    ],
  },
];

// image = certificate picture in /public/certs, link = official verification page
export type Certification = { name: string; issuer: string; year: string; icon: string; image?: string; link?: string };

export const certifications: Certification[] = [
  {
    name: "Oracle Fusion AI Agent Studio Certified Foundations Associate",
    issuer: "Oracle",
    year: "Nov 2026",
    icon: "oracle",
    image: "/certs/oracle-ai-agent.jpg",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B0184E080E2ABFE19BA38C06C145FFDD680D3E1FA0C84761F9910581FED49B1A",
  },
  {
    name: "Google AI Professional Certificate",
    issuer: "Google · Coursera · 8 courses",
    year: "Nov 2026",
    icon: "google",
    image: "/certs/google-ai.jpg",
    link: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/NEFN8XA38R5I",
  },
  {
    name: "Machine Learning for Data Science Projects",
    issuer: "IBM SkillsBuild",
    year: "Nov 2026",
    icon: "ibm",
    image: "/certs/ibm-ml.jpg",
    link: "https://www.credly.com/badges/d8cf4bf1-4e57-4119-896f-10ef729edfbe/public_url",
  },
  {
    name: "Google Analytics Certification",
    issuer: "Google Skillshop",
    year: "Nov 2026",
    icon: "googleanalytics",
    image: "/certs/google-analytics.jpg",
    link: "https://skillshop.credential.net/14c0fb4b-7508-4f5d-8dce-e5a8fb3cd60a#acc.LQPlUIhv",
  },
  {
    name: "Power BI for Beginners",
    issuer: "Microsoft · Simplilearn",
    year: "Nov 2026",
    icon: "powerbi",
    image: "/certs/power-bi.jpg",
    link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzIyIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTEwNTA4MjJfMTEzOTc3NTVfMTc5NTAyMTc0NTk2MS5wbmciLCJ1c2VybmFtZSI6Ik1PSEFNQUQgU1lBRklRIFNZQUhNSUwifQ%3D%3D",
  },
  {
    name: "Introduction to MS Excel",
    issuer: "Microsoft · Simplilearn",
    year: "Nov 2026",
    icon: "excel",
    image: "/certs/ms-excel.jpg",
    link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzc3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTEwNDk0OThfMTEzOTc3NTVfMTc5NTAwNDgwMDQ0Ni5wbmciLCJ1c2VybmFtZSI6Ik1PSEFNQUQgU1lBRklRIFNZQUhNSUwifQ%3D%3D",
  },
];

export const awards = [
  { year: "2026", title: "Mobile Application Excellence Award", detail: "OptiLearn — FCI Innovation Showcase 2026, UMSKAL" },
  { year: "2026", title: "Gold Medal & Best Community Transformation Award", detail: "Chanang Hill — Impact Digital Community Tourism (IDCT) 2.0" },
  { year: "2026", title: "Best Project Award (1st Place)", detail: "FloatIQ — Smart Tech Innovation Exhibition (INNOVATIOT)" },
  { year: "2025", title: "Finalist", detail: "MarineHack 2025" },
  { year: "2023–26", title: "Dean's Award × 6", detail: "Every semester of the degree, UMSKAL" },
  { year: "2023", title: "1st Runner Up", detail: "AUMS Feed — Anugerah Gemilang Teknologi Maklumat" },
  { year: "2022–23", title: "Dean's Award × 2", detail: "Foundation in IT, UMS Kota Kinabalu (CGPA 3.88, First Class)" },
  { year: "2022", title: "Anugerah Khas Peperiksaan Awam — 7A SPM", detail: "Best subject award in Computer Science, Maktab Sabah" },
];

export const education = [
  {
    period: "Oct 2023 – Present",
    title: "Bachelor of IT (Hons.) — Business Computing",
    place: "Universiti Malaysia Sabah Kampus Antarabangsa Labuan",
    logo: "/logos/ums.png",
    detail: "CGPA 3.80 · BKNS Scholar",
  },
  {
    period: "Oct 2022 – Sept 2023",
    title: "Foundation in Information Technology",
    place: "Universiti Malaysia Sabah, Kota Kinabalu",
    logo: "/logos/ums.png",
    detail: "CGPA 3.88 (First Class) · MUET Band 4",
  },
  {
    period: "2017 – 2021",
    title: "Sijil Pelajaran Malaysia (SPM)",
    place: "Maktab Sabah Kota Kinabalu (Sabah College)",
    logo: "/logos/maktab-sabah.png",
    detail: "7A · Computer Science as core subject",
  },
];

export const experience = [
  {
    period: "Aug – Sept 2026",
    title: "Part-Time Courier Dispatcher",
    place: "J&T Express Sabah",
    logo: "/logos/jnt-logo.png",
    logoFill: true,
    points: [
      "Managed daily courier assignments and delivery-area allocation in Microsoft Excel with the HR team",
      "Sorted and routed parcels by delivery area for on-time delivery",
    ],
  },
  {
    period: "Jul – Aug 2026",
    title: "Assistant Chief Examination Invigilator",
    place: "Majlis Peperiksaan Malaysia (MPM) · STPM & MUET",
    logo: "/logos/mpm.png",
    points: [
      "Coordinated exam sessions and handled confidential exam papers under strict procedures",
      "Recorded attendance and daily operations using logbooks and Excel",
    ],
  },
  {
    period: "Feb – Apr 2025",
    title: "Part-Time e-Hailing Driver",
    place: "Maxim Kota Kinabalu",
    logo: "/logos/maxim.png",
    logoFill: true,
    points: ["Provided safe, reliable transport with consistent customer service"],
  },
];

export const leadership = [
  { year: "2026", role: "Programme Facilitator", event: "SULAM: Wanita & AI 2.0", type: "Facilitator" },
  { year: "2026", role: "University Representative", event: "IDCT 2.0 — Kota Samarahan, Sarawak", type: "Representative" },
  { year: "2026", role: "Faculty Representative", event: "INNOVATIOT — Smart Tech Innovation Exhibition", type: "Representative" },
  { year: "2025", role: "University Representative", event: "MarineHack 2025", type: "Representative" },
  { year: "2025", role: "Facilitator & AJK Multimedia", event: "SULAM: MySave & War On Stigma", type: "Facilitator" },
  { year: "2024", role: "Committee Member", event: "Rakan Muda Labuan", type: "Committee" },
];
