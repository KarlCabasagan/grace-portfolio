export type ThemeMode = 'dark' | 'pastel'

export type NavSectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'interests'
  | 'contact'

export interface NavItem {
  id: NavSectionId
  label: string
}

export interface SkillTile {
  id: string
  title: string
  detail: string
  iconName:
    | 'code'
    | 'cpu'
    | 'globe'
    | 'database'
    | 'palette'
    | 'users'
    | 'message'
}

export interface ToolLogoItem {
  id: 'python' | 'cpp' | 'java' | 'html5' | 'css3' | 'arduino'
  name: string
  note: string
}

export type ProjectCategory = 'all' | 'iot' | 'web' | 'mobile'

export interface ProjectItem {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  category: Exclude<ProjectCategory, 'all'>
  tags: string[]
  image?: string
  featured?: boolean
  githubUrl?: string
  hacksterUrl?: string
  role?: string
  status?: string
}

export interface InterestItem {
  id: string
  title: string
  image: string
  subtitle: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  highlights: string[]
}

export interface EducationItem {
  school: string
  degree: string
  period: string
  location: string
  honors: string
}

export interface LeadershipItem {
  role: string
  org: string
  period: string
  summary: string
}

export interface SeminarItem {
  title: string
  organizer: string
  date: string
}

export const PROFILE = {
  brandName: 'Grace Soronio',
  fullName: 'Mary Grace V. Soronio',
  degreeLine: '4th Year • Computer Applications',
  tagline: 'Code. Create. Play. Read. Repeat.',
  heroBio:
    'A passionate Computer Applications student who loves building Embedded & IoT projects, programming, and exploring the limitless world of technology!',
  aboutIntroPrefix: "Hi! I'm ",
  aboutIntroName: 'Grace Soronio',
  aboutIntroMiddle:
    ", a 4th year Computer Applications student at MSU-IIT majoring in Embedded Systems. I'm a super friendly person who loves games, manga and manhwa, and treasures a lot of the little things in life. I'm always eager to learn, create, and connect with ",
  aboutIntroHighlight: 'amazing people!',
  aboutScript: "Let's be friends!",
  heroScript: 'Nice to meet you!',
  infoRows: [
    { label: 'Course', value: 'Computer Applications', icon: 'cap' as const },
    { label: 'Year Level', value: '4th Year', icon: 'calendar' as const },
    { label: 'Location', value: 'Philippines', icon: 'pin' as const },
  ],
  email: 'marygrace.soronio@g.msuiit.edu.ph',
  phone: '+63 966 043 4042',
  locationDetail: 'Barangay Ditucalan, Iligan City, Lanao del Norte, 9200',
  university: 'Mindanao State University - Iligan Institute of Technology',
  cgpa: '1.67351 • Dean’s Lister',
  seeking: 'Seeking a 700-hour OJT role in Embedded Systems, IoT, or Software Engineering',
  links: {
    github: 'https://github.com/MaryGraceSoronio',
    linkedin: 'https://www.linkedin.com/in/mary-grace-soronio-943663298',
    hackster: 'https://www.hackster.io/marygracesoronio',
    portfolio: 'https://mg-soronio.netlify.app/',
    email: 'mailto:marygrace.soronio@g.msuiit.edu.ph',
  },
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
]

export const SKILL_TILES: SkillTile[] = [
  {
    id: 'programming',
    title: 'Programming',
    detail: 'C, C++, Python, Java, PLC, Verilog HDL',
    iconName: 'code',
  },
  {
    id: 'iot',
    title: 'IoT & Embedded Systems',
    detail: 'ESP32, STM32 (RT-Spark), Arduino Uno, PCB & Sensors',
    iconName: 'cpu',
  },
  {
    id: 'web',
    title: 'Web Development',
    detail: 'React JS/TS, JavaScript, PHP, Laravel, HTML & CSS',
    iconName: 'globe',
  },
  {
    id: 'db',
    title: 'Database Management',
    detail: 'XAMPP, MySQL, Role-based Analytics & Tracking Portals',
    iconName: 'database',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    detail: 'SquareLine Studio, LVGL HMI, Canva & Responsive UI',
    iconName: 'palette',
  },
  {
    id: 'teamwork',
    title: 'Teamwork',
    detail: 'Cross-functional hardware/software & council leadership',
    iconName: 'users',
  },
  {
    id: 'communication',
    title: 'Communication',
    detail: 'English, Cebuano, Filipino, Japanese (A1/A2) • ESL Teacher',
    iconName: 'message',
  },
]

export const TOOL_LOGOS: ToolLogoItem[] = [
  { id: 'python', name: 'Python', note: 'ML, Edge Impulse, Web & Scripting' },
  { id: 'cpp', name: 'C / C++', note: 'Embedded Firmware, FreeRTOS & Arduino' },
  { id: 'java', name: 'Java', note: 'Object-Oriented Systems & Applications' },
  { id: 'html5', name: 'HTML5', note: 'Semantic Web & Responsive Interfaces' },
  { id: 'css3', name: 'CSS3', note: 'Tailwind CSS & Modern UI Styling' },
  { id: 'arduino', name: 'Arduino / ESP32', note: 'IoT Telemetry, Sensors & RT-Thread' },
]

export const EXTRA_TOOLS = [
  'ESP32',
  'STM32 (RT-Spark)',
  'RT-Thread Studio',
  'AMD Vivado',
  'CODESYS PLC',
  'React JS / TS',
  'Laravel & PHP',
  'Edge Impulse',
  'Google Colab',
  'Qt Creator',
  'Wokwi',
  'Cisco Packet Tracer',
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fermonitor',
    title: 'FERMONITOR: ML Electronic Nose',
    shortDesc:
      'ML-driven IoT electronic nose monitoring shrimp paste fermentation with MQ gas sensors & ADS1115.',
    fullDesc:
      'Undergraduate Thesis (In Progress). Leading hardware-software integration for a non-invasive electronic nose using MQ-137, MQ-136, MQ-135, and NDIR CO2 gas sensors with a 16-bit ADS1115 ADC and edge machine learning to classify fermentation states (Normal, At-Risk, Possible Spoilage).',
    category: 'iot',
    tags: ['IoT', 'ESP32', 'Edge ML'],
    image: '/assets/projects/fermonitor.png',
    featured: true,
    githubUrl: 'https://github.com/MaryGraceSoronio/SIDOSCD_VoxTek.git',
    role: 'Lead Developer & Coordinator',
    status: 'Undergraduate Thesis • In Progress',
  },
  {
    id: 'contribution-tracker',
    title: 'College Contribution Tracker',
    shortDesc:
      'Web financial tracking portal with role-based auth, real-time analytics, and report generation.',
    fullDesc:
      'Co-developed a full-stack web financial portal for student organizations featuring role-based authentication, live analytics dashboards, transaction verification workflows, and automated student fee reporting.',
    category: 'web',
    tags: ['Web Dev', 'React', 'Database'],
    image: '/assets/projects/contribution-tracker.png',
    featured: true,
    githubUrl: 'https://github.com/MaryGraceSoronio/ccs-contribution-tracker-system.git',
    role: 'Co-Developer',
  },
  {
    id: 'campuslink',
    title: 'MSU-IIT CampusLink',
    shortDesc:
      'Centralized mobile campus portal for notifications, e-services, and emergency safety modules.',
    fullDesc:
      'Developed a centralized student service & engagement mobile portal featuring real-time campus notifications, e-service request tracking, emergency safety alerts, and role-based administrative dashboards.',
    category: 'mobile',
    tags: ['Mobile App', 'Database', 'UI/UX'],
    image: '/assets/projects/campuslink.png',
    featured: true,
    githubUrl: 'https://github.com/MaryGraceSoronio/msu-iit-connect.git',
    role: 'Mobile & Full-Stack Developer',
  },
  {
    id: 'rt-thread-oven',
    title: 'RT-Thread HMI Drying Oven',
    shortDesc:
      'Interactive industrial drying oven HMI control dashboard built with RT-Thread, SquareLine Studio & LVGL.',
    fullDesc:
      'Developed an interactive HMI drying oven control dashboard on an RT-Thread board featuring automatic temperature presets, manual rotary controls, real-time safety interlocks, and custom LVGL GUI assets.',
    category: 'iot',
    tags: ['RT-Thread', 'LVGL', 'HMI'],
    hacksterUrl:
      'https://www.hackster.io/voxtek/rt-thread-hmi-drying-oven-simulated-control-dashboard-86429e',
  },
  {
    id: 'aquaflush',
    title: 'AquaFlush: Water-Flow Monitor',
    shortDesc:
      'Arduino urban drainage monitoring prototype using pulse flow sensors, ISRs, and I²C LCD telemetry.',
    fullDesc:
      'Built an Arduino-based urban drainage monitoring prototype leveraging pulse-based water flow sensors, hardware interrupt service routines (ISRs), and an I²C LCD readout for real-time flow telemetry.',
    category: 'iot',
    tags: ['Arduino', 'C++', 'Telemetry'],
    githubUrl: 'https://github.com/ShaniceReih/AquaFlush-Water-Flow-Monitoring.git',
  },
  {
    id: 'stm32-freertos',
    title: 'STM32 & FreeRTOS Room Monitor',
    shortDesc:
      'Multitasking FreeRTOS embedded firmware executing real-time scheduling and multi-sensor acquisition.',
    fullDesc:
      'Programmed a deterministic FreeRTOS embedded C application simulated in Wokwi to perform concurrent real-time task scheduling and multi-sensor environmental monitoring.',
    category: 'iot',
    tags: ['FreeRTOS', 'STM32', 'Embedded C'],
    githubUrl: 'https://github.com/MaryGraceSoronio/bca182-freertos-multisensor.git',
    hacksterUrl:
      'https://www.hackster.io/marygracesoronio/simulated-stm32-freertos-room-monitoring-system-in-wokwi-c2216d',
  },
  {
    id: 'mp3-player',
    title: 'Personal MP3 Player (RT-Spark)',
    shortDesc:
      'Multithreaded standalone embedded audio media player integrating microcontroller & audio firmware.',
    fullDesc:
      'Integrated RT-Spark microcontroller hardware and multithreaded FreeRTOS audio decoding firmware to build a responsive, standalone embedded MP3 media player.',
    category: 'iot',
    tags: ['Embedded', 'FreeRTOS', 'Firmware'],
    githubUrl: 'https://github.com/MaryGraceSoronio/bca182-laboratory2-mp3-player.git',
    hacksterUrl:
      'https://www.hackster.io/marygracesoronio/multithreaded-rt-spark-mp3-player-using-freertos-28f1c9',
  },
  {
    id: 'activity-recognition',
    title: 'Activity Recognition System',
    shortDesc:
      'Edge-to-web ML telemetry system classifying physical activities and streaming motion states live.',
    fullDesc:
      'Built an edge-to-web human activity recognition system on RT-Spark using Edge Impulse machine learning models to classify physical movements and stream live motion states to a dynamic web dashboard.',
    category: 'iot',
    tags: ['Edge ML', 'RT-Spark', 'Dashboard'],
    githubUrl: 'https://github.com/msyennna/rt-spark-activity-recognition.git',
    hacksterUrl:
      'https://www.hackster.io/phoebiencanete/rt-spark-cloud-based-human-activity-recognition-3a945f',
  },
]

export const INTERESTS: InterestItem[] = [
  {
    id: 'gaming',
    title: 'Gaming',
    image: '/assets/interests/gaming.png',
    subtitle: 'Cozy & competitive sessions',
  },
  {
    id: 'manga',
    title: 'Manga & Manhwa',
    image: '/assets/interests/manga.png',
    subtitle: 'Storytelling & inked panels',
  },
  {
    id: 'kuromi',
    title: 'Kuromi ♡',
    image: '/assets/interests/kuromi.png',
    subtitle: 'Favorite goth-cute icon',
  },
  {
    id: 'iot',
    title: 'Technology & IoT',
    image: '/assets/interests/iot.png',
    subtitle: 'MCUs, sensors & hardware',
  },
  {
    id: 'books',
    title: 'Books & Novels',
    image: '/assets/interests/books.png',
    subtitle: 'Late-night reading corners',
  },
  {
    id: 'collecting',
    title: 'Collecting Stuff',
    image: '/assets/interests/collecting.png',
    subtitle: 'Figures, plushies & keepsakes',
  },
]

export const FUN_FACTS: string[] = [
  'I love playing games!',
  "I'm a manga & manhwa enthusiast!",
  'I adore Kuromi ♡',
  'I treasure a lot of stuff!',
  "I'm always here for my loved ones! ♡",
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'English Secondary Language Teacher (Remote)',
    company: 'Native Camp Japan',
    period: 'June 2025 – Present • 1 yr 5 mos',
    location: 'Remote, Japan',
    highlights: [
      'Delivered engaging ESL lessons and customized plans, boosting student proficiency.',
      'Used multimedia resources and interactive techniques for inclusive cultural exchange.',
    ],
  },
  {
    role: 'Freelance YouTube Video Automation Editor (Remote)',
    company: 'Independent Creator Clients',
    period: 'October 2024 – June 2025 • 9 mos',
    location: 'Remote',
    highlights: [
      'Voiced, edited, and produced step-by-step tutorial videos from concept to final export.',
      'Designed automated editing templates, callouts, captions, and pacing presets.',
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    school: 'Mindanao State University - Iligan Institute of Technology',
    degree: 'BS Computer Applications Major in Embedded Systems',
    period: 'August 2023 – Present',
    location: 'Iligan City, Philippines',
    honors: 'CGPA: 1.67351 | Dean’s Lister',
  },
  {
    school: 'Tomas Cabili National High School',
    degree: 'TVL — Computer System Servicing',
    period: 'June 2021 – July 2023',
    location: 'Iligan City, Philippines',
    honors: 'Graduated With Honors',
  },
]

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: 'Budget & Finance Committee Undersecretary',
    org: 'CCS Student Council, MSU-IIT',
    period: 'August 2025 – July 2026',
    summary: 'Managed fee tracking, financial records, and event logistics for college activities.',
  },
  {
    role: 'Budget & Finance Committee Associate',
    org: 'CCS Executive Council, MSU-IIT',
    period: 'August 2024 – July 2025',
    summary: 'Supported budget tracking, expense documentation, and event logistics.',
  },
  {
    role: 'Executive Secretary',
    org: 'Computer Applications Society, MSU-IIT',
    period: 'August 2023 – May 2024',
    summary: 'Oversaw organizational event planning, task tracking, and administrative records.',
  },
]

export const SEMINARS: SeminarItem[] = [
  {
    title: 'AI Career Readiness Training',
    organizer: 'AI Ready ASEAN / MSU-IIT, Iligan City',
    date: 'August 18, 2026',
  },
  {
    title: 'Quantum Circuits as Pictures: Intro to ZX Calculus',
    organizer: 'Quantum Computing Society of the Philippines',
    date: 'March 20, 2026',
  },
  {
    title: 'Embedded Systems Programming Using RT-Thread IoT OS',
    organizer: 'RT-Thread / CCS, MSU-IIT, Iligan City',
    date: 'November 24–25, 2025',
  },
  {
    title: 'Seize Your Opportunity: OJT Preparation Workshop',
    organizer: 'KadaKareer / CCS, MSU-IIT, Iligan City',
    date: 'November 24, 2025',
  },
  {
    title: 'IoT Conference Philippines',
    organizer: 'IoTCon Philippines / SMX Convention Center, Pasay City',
    date: 'September 10–11, 2025',
  },
]
