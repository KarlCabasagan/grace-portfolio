export type ThemeMode = 'dark' | 'pastel'

export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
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

export type ProjectCategory = 'all' | 'embedded' | 'iot-ai' | 'web-mobile'

export const PROJECT_CATEGORY_META: Record<
  Exclude<ProjectCategory, 'all'>,
  { label: string; shortLabel: string }
> = {
  embedded: { label: 'Embedded & Hardware', shortLabel: 'Embedded' },
  'iot-ai': { label: 'IoT & Edge AI', shortLabel: 'IoT & AI' },
  'web-mobile': { label: 'Web & Mobile', shortLabel: 'Web & Mobile' },
}

export interface ProjectItem {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  category: Exclude<ProjectCategory, 'all'>
  tags: string[]
  image?: string
  featured?: boolean
  liveUrl?: string
  githubUrl?: string
  hacksterUrl?: string
  demoUrl?: string
  figmaUrl?: string
  docsUrl?: string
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
    email: 'mailto:marygrace.soronio@g.msuiit.edu.ph',
  },
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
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
    id: 'mp3-player',
    title: 'Personal MP3 Player',
    shortDesc:
      'Standalone embedded media player with RT-Spark, DAC audio output, and user track controls.',
    fullDesc:
      'Developed a functional, standalone embedded media player by integrating an RT-Spark microcontroller and hardware components with dedicated audio playback firmware. Mapped hardware peripheral interfaces, managed digital-to-analog output signals, and implemented user input controls for seamless track selection and reliable audio decoding on a custom hardware setup.',
    category: 'embedded',
    tags: ['RT-Spark', 'Embedded', 'Audio DAC'],
    image: '/assets/projects/mp3-player.webp',
    featured: true,
    githubUrl: 'https://github.com/MaryGraceSoronio/bca182-laboratory2-mp3-player.git',
    hacksterUrl:
      'https://www.hackster.io/marygracesoronio/multithreaded-rt-spark-mp3-player-using-freertos-28f1c9',
  },
  {
    id: 'contribution-tracker',
    title: 'College Contribution Tracking System',
    shortDesc:
      'Web financial management portal with role-based auth, analytics dashboards, and PDF reports.',
    fullDesc:
      'Developed a web-based financial management portal designed to streamline student contribution collection, record-keeping, and receipt verification for academic departments. Featuring role-based authentication using institutional credentials, the platform provides administrators with dynamic analytics dashboards—including payment distribution charts, weekly collection graphs, and semester filters—alongside searchable transaction logs and automated PDF report generation for unsettled accounts.',
    category: 'web-mobile',
    tags: ['Web App', 'Analytics', 'PDF Reports'],
    image: '/assets/projects/contribution-tracker.webp',
    featured: true,
    liveUrl: 'https://ccs-cts.netlify.app/',
    githubUrl: 'https://github.com/MaryGraceSoronio/ccs-contribution-tracker-system.git',
  },
  {
    id: 'rt-thread-oven',
    title: 'RT-Thread HMI Industrial Drying Oven Simulated Control Dashboard',
    shortDesc:
      'Interactive industrial drying oven HMI built with RT-Thread, SquareLine Studio, and LVGL.',
    fullDesc:
      'Engineered an interactive Human-Machine Interface (HMI) control dashboard for industrial drying oven simulation built on the RT-Thread RTOS and Renesas RA6M3 platform. Developed using SquareLine Studio and LVGL graphics libraries, the HMI interface enables users to toggle between preset automatic drying modes and manual potentiometer-style rotary controls, featuring real-time safety indicator logic, interactive numeric keypads, and dynamic multi-level warning notifications mapped to simulated cavity temperatures.',
    category: 'embedded',
    tags: ['RT-Thread', 'LVGL', 'HMI'],
    image: '/assets/projects/rt-thread-oven.webp',
    featured: true,
    githubUrl: 'https://github.com/MaryGraceSoronio/SIDOSCD_VoxTek.git',
    hacksterUrl:
      'https://www.hackster.io/voxtek/rt-thread-hmi-drying-oven-simulated-control-dashboard-86429e',
  },
  {
    id: 'fermonitor',
    title: 'FERMONITOR: Machine Learning-Driven Electronic Nose for Artisanal Fermentation Monitoring',
    shortDesc:
      'Local-first Raspberry Pi 4B electronic nose with on-device ML inference and Flask/Firebase telemetry.',
    fullDesc:
      'Co-authored and led the end-to-end software architecture, hardware integration, and telemetry pipeline for a non-invasive electronic nose monitoring system tailored for small-scale fermented food producers. Designed a local-first Linux service stack running on Raspberry Pi 4B that decouples continuous sensor polling, on-device machine learning inference, SQLite local caching, and asynchronous store-and-forward Firebase synchronization. Formulated a 22-feature ML pipeline over 10-minute gas response windows normalized against variable pail fill volumes, paired with a dual-deployment Flask/Firebase web interface.',
    category: 'iot-ai',
    tags: ['Raspberry Pi 4B', 'Edge ML', 'Flask & Firebase'],
    role: 'Co-Author & Lead Architect',
    status: 'Undergraduate Thesis • In Progress',
  },
  {
    id: 'stm32-freertos',
    title: 'Real-Time Multisensor Room Monitoring System',
    shortDesc:
      'FreeRTOS embedded C application coordinating concurrent sensor loops and predictable task scheduling.',
    fullDesc:
      'Engineered a FreeRTOS-based embedded C application to practice multi-tasking architectures, task scheduling, and real-time sensor integration. The system coordinates concurrent sensor data acquisition loops to continuously monitor ambient room conditions, ensuring predictable execution timing and reliable task management across multiple environmental input streams.',
    category: 'embedded',
    tags: ['FreeRTOS', 'STM32', 'Embedded C'],
    githubUrl: 'https://github.com/MaryGraceSoronio/bca182-freertos-multisensor.git',
    hacksterUrl:
      'https://www.hackster.io/marygracesoronio/simulated-stm32-freertos-room-monitoring-system-in-wokwi-c2216d',
  },
  {
    id: 'activity-recognition',
    title: 'Activity Recognition System',
    shortDesc:
      'Edge-to-web motion telemetry classifying idle, walking, and running states on a live dashboard.',
    fullDesc:
      'Built an edge-to-web telemetry system designed to process motion sensor data, classify user physical activities, and present real-time movement states. By implementing feature extraction algorithms on sensor inputs, the system categorizes movement into idle, walking, and running states, dynamically visualizing telemetry data and classification outputs through an interactive web dashboard.',
    category: 'iot-ai',
    tags: ['Edge ML', 'RT-Spark', 'Telemetry'],
    githubUrl: 'https://github.com/MaryGraceSoronio/rt-spark-activity-recognition.git',
    hacksterUrl:
      'https://www.hackster.io/phoebiencanete/rt-spark-cloud-based-human-activity-recognition-3a945f',
  },
  {
    id: 'industrial-drying-oven-control',
    title: 'Industrial Drying Oven Control System',
    shortDesc:
      'Multi-platform industrial thermal control across CODESYS PLC, Verilog HDL interlocks, and RT-Thread RTOS.',
    fullDesc:
      'Engineered real-time industrial temperature and process control logic utilizing a multi-platform control approach across CODESYS PLC programming, Verilog HDL safety interlocks, and RT-Thread RTOS. The system models multi-stage thermal operational loops, integrating real-time sensor polling, safety status displays, and automated process management for reliable industrial heating applications.',
    category: 'embedded',
    tags: ['CODESYS PLC', 'Verilog HDL', 'RT-Thread'],
    demoUrl: 'https://drive.google.com/file/d/1lRLGec-UeTProo6J7GAswQ8ufEBXrGBk/view?usp=sharing',
    docsUrl: 'https://sites.google.com/g.msuiit.edu.ph/bca153finalprojectsoronio/home',
  },
  {
    id: 'cv-keyboard-detection',
    title: 'Computer Vision-Based Keyboard Detection',
    shortDesc:
      'Edge Impulse computer vision model trained to detect and localize mobile keyboards in image streams.',
    fullDesc:
      'Developed and trained an edge machine learning computer vision model using Edge Impulse to accurately detect and localize mobile keyboards within image streams. The project involved dataset curation, image preprocessing, and model training to generate precise bounding boxes around target objects for real-time object detection on resource-constrained edge hardware.',
    category: 'iot-ai',
    tags: ['Edge Impulse', 'Computer Vision', 'Edge AI'],
  },
  {
    id: 'dc-power-supply-12v',
    title: '12V DC Power Supply Design and Construction',
    shortDesc:
      'Simulated and hand-assembled regulated 12V variable DC benchtop power supply unit.',
    fullDesc:
      'Designed, simulated, and manually assembled a regulated 12V DC variable power supply unit to deliver stable voltage output for laboratory testing and electronic prototyping. Encompassed transformer selection, AC-to-DC rectification, filtering, linear voltage regulation, circuit schematic design, PCB layout optimization, and precision soldering for low-ripple performance.',
    category: 'embedded',
    tags: ['PCB Design', 'Power Electronics', 'Hardware'],
  },
  {
    id: 'fpga-drying-oven-controller',
    title: 'FPGA-Based Automated Industrial Drying Oven Controller',
    shortDesc:
      'Deterministic VHDL industrial oven controller simulated in AMD Vivado with One-Hot FSM & PWM.',
    fullDesc:
      'Architected and verified a hardware-deterministic industrial drying oven controller in VHDL, simulated using AMD Vivado to eliminate software-execution vulnerabilities in thermal processing. Built around a One-Hot encoded Finite State Machine managing IDLE, PREHEAT, DRYING, and COOLING states with hardwired combinational safety interlocks, custom 1Hz clock division, and dynamic PWM thermal feedback logic.',
    category: 'embedded',
    tags: ['VHDL', 'FPGA', 'AMD Vivado'],
  },
  {
    id: 'ricedirect-ph',
    title: 'RICEDIRECT PH: Smart Rice Bin & E-Commerce Delivery System',
    shortDesc:
      'Qt C++/QML desktop supply chain app paired with a sensor-monitored smart rice bin prototype.',
    fullDesc:
      'Engineered a comprehensive IoT-driven agricultural supply chain platform combining a Qt C++ desktop GUI app with a smart rice bin hardware prototype. Built with OOP principles and QML, the desktop app features product cataloging, automated dispensing controls, inventory management, and direct farmer-to-consumer workflows, while the bin prototype tracks temperature, moisture, and load cell weight for automated reorders.',
    category: 'iot-ai',
    tags: ['Qt C++ / QML', 'IoT Sensors', 'OOP'],
    githubUrl: 'https://github.com/MaryGraceSoronio/RiceDirect-PH.git',
    figmaUrl:
      'https://www.figma.com/proto/ngF0TXo5D4bRWZE1WzQoMR/RiceDirect?node-id=0-1&t=fWTCdkpk2xPXjJnN-1',
  },
  {
    id: 'etee',
    title: 'eTee: Manure Management for Small-Scale Chicken Coops using IoT',
    shortDesc:
      'Solar-powered IoT coop with ATmega2560, ESP32, YOLO-V3 on Raspberry Pi 5, and Node.js PWA.',
    fullDesc:
      'Designed and developed a solar-powered IoT chicken coop environment tailored for small-scale backyard poultry operations to automate waste handling and minimize health risks. Pairs an ATmega2560 data acquisition unit and ESP32 DevKit V3 with DHT22, MH-Z19C, and MQ-137 sensors, a motorized inclined conveyor belt, and an edge-deployed YOLO-V3 computer vision model on Raspberry Pi 5 streaming to a Node.js PWA dashboard.',
    category: 'iot-ai',
    tags: ['ESP32', 'YOLO-V3', 'Raspberry Pi 5'],
  },
  {
    id: 'campuslink',
    title: 'MSU-IIT CampusLink: Mobile Application for Student Service & Engagement',
    shortDesc:
      'Centralized university mobile app for announcements, e-service workflows, and safety alerts.',
    fullDesc:
      'Developed a centralized mobile application designed to modernize university communication and streamline campus administrative service delivery. Integrates real-time institutional announcement feeds, digital e-service request workflows, and a one-tap emergency safety module on a MongoDB cloud backend with role-based access and analytical dashboards for students, council officers, and administrators.',
    category: 'web-mobile',
    tags: ['Mobile App', 'MongoDB', 'Analytics'],
    githubUrl: 'https://github.com/MaryGraceSoronio/msu-iit-connect.git',
    demoUrl: 'https://drive.google.com/file/d/196OfdoYhliQ3gbWSnEIzEZqUaGYrglAZ/view?usp=sharing',
  },
  {
    id: 'digistamp',
    title: 'DIGISTAMP: Gamified POS Loyalty Platform',
    shortDesc:
      'Android kiosk React loyalty app with instant RNG mini-games, Express API, and MongoDB analytics.',
    fullDesc:
      'Conceptualized and built a gamified SaaS loyalty platform designed to replace traditional paper punch cards at local small business checkouts. Deploys a touchscreen React web app locked in Android kiosk mode where customers enter their phone number to play instant 10-second RNG mini-games for micro-rewards, backed by an Express Node.js API, MongoDB database, and SaaS analytics dashboard.',
    category: 'web-mobile',
    tags: ['React', 'Node.js & MongoDB', 'SaaS'],
  },
  {
    id: 'aquaflush',
    title: 'AquaFlush: Arduino-Based Water-Flow Monitoring System',
    shortDesc:
      'Arduino urban drainage prototype using hardware interrupts, flow velocity telemetry, and 16×2 LCD.',
    fullDesc:
      'Designed and constructed an Arduino-based urban drainage monitoring laboratory prototype to address local community flooding concerns. Embedded C++ firmware attaches hardware interrupts to a pulse-output water-flow sensor to calculate real-time fluid velocity in liters per hour, outputting continuous telemetry to a 16×2 I²C LCD display and serial monitor.',
    category: 'embedded',
    tags: ['Arduino', 'C++', 'Hardware ISRs'],
    githubUrl: 'https://github.com/MaryGraceSoronio/AquaFlush-Water-Flow-Monitoring.git',
  },
  {
    id: 'qr-attendance-laravel',
    title: 'QR-Attendance-System-With-Laravel-API',
    shortDesc:
      'Real-time mobile attendance system with dynamic single-use QR codes and Laravel RESTful API.',
    fullDesc:
      'Designed and implemented a real-time mobile attendance management application developed to prevent proxy attendance and eliminate manual record-keeping inefficiencies in academic institutions. Built with a Figma-designed interface and a Laravel RESTful API, it generates continuously refreshing single-use QR codes with session validation, encryption, and manual administrative overrides.',
    category: 'web-mobile',
    tags: ['Laravel API', 'Mobile', 'Dynamic QR'],
    githubUrl: 'https://github.com/MaryGraceSoronio/QR-Attendance-System-With-Laraverl-API.git',
  },
  {
    id: 'line-following-robot',
    title: 'Line-Following Robot using ATmega328P and 8-bit AVR Assembly',
    shortDesc:
      'Autonomous line-following robot programmed purely in 8-bit AVR Assembly with 1ms Timer0 ISRs.',
    fullDesc:
      'Designed, built, and programmed an autonomous line-following robot powered by an ATmega328P microcontroller, an L298N H-Bridge motor driver, twin IR proximity sensors, and an 11.1V LiPo battery. Low-level control logic was written entirely in 8-bit AVR Assembly using PlatformIO to manage precise 1ms Timer0 background interrupts, differential motor PWM speed adjustments, and custom state machine intersection stop sequences.',
    category: 'embedded',
    tags: ['AVR Assembly', 'ATmega328P', 'PlatformIO'],
  },
]

export const INTERESTS: InterestItem[] = [
  {
    id: 'gaming',
    title: 'Gaming',
    image: '/assets/interests/gaming.webp',
    subtitle: 'Cozy & competitive sessions',
  },
  {
    id: 'manga',
    title: 'Manga & Manhwa',
    image: '/assets/interests/manga.webp',
    subtitle: 'Storytelling & inked panels',
  },
  {
    id: 'kuromi',
    title: 'Kuromi ♡',
    image: '/assets/interests/kuromi.webp',
    subtitle: 'Favorite goth-cute icon',
  },
  {
    id: 'iot',
    title: 'Technology & IoT',
    image: '/assets/interests/iot.webp',
    subtitle: 'MCUs, sensors & hardware',
  },
  {
    id: 'momonga',
    title: 'Momonga ♡',
    image: '/assets/interests/momonga.webp',
    subtitle: 'Cheeky Chiikawa flying squirrel',
  },
  {
    id: 'collecting',
    title: 'Collecting Pandas',
    image: '/assets/interests/collecting.webp',
    subtitle: 'Panda plushies, figures & keepsakes',
  },
]

export const FUN_FACTS: string[] = [
  'I love playing games!',
  "I'm a manga & manhwa enthusiast!",
  'I adore Kuromi ♡',
  'I like pandas!',
  'I love Momonga from Chiikawa!',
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
