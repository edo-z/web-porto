export const personalInfo = {
  name: "Ewaldo Zenobia",
  title: "AIoT Electrical Engineer & AI/ML Developer",
  tagline: "Crafting innovative solutions at the intersection of AI and IoT.",
  bio: [
    "I am a passionate AIoT Electrical Engineer and AI/ML Developer with a knack for creating innovative solutions that blend artificial intelligence with the Internet of Things. My journey began in the world of electrical engineering, where I developed a strong foundation in hardware design and embedded systems. Over time, my curiosity led me to explore the realm of software development, particularly in AI and machine learning.",
    "With a background in both hardware and software, I thrive on bridging the gap between the physical and digital worlds. I have experience working on projects that involve real-time data processing, predictive analytics, and intelligent automation. My goal is to leverage my skills to build smart systems that can improve efficiency, enhance user experiences, and drive innovation across various industries.",
  ],
  email: "busines.aldozeno@gmail.com",
  location: "Surabaya, Indonesia",
}

export const skills = [
  { name: "TypeScript", level: "expert", proficiency: 90, icon: "FaCode" },
  { name: "React", level: "expert", proficiency: 88, icon: "FaReact" },
  { name: "Next.js", level: "expert", proficiency: 85, icon: "FaCode" },
  { name: "Node.js", level: "advanced", proficiency: 78, icon: "FaNodeJs" },
  { name: "Python", level: "advanced", proficiency: 75, icon: "FaPython" },
  { name: "Tailwind CSS", level: "expert", proficiency: 87, icon: "FaPalette" },
  { name: "PostgreSQL", level: "advanced", proficiency: 72, icon: "FaDatabase" },
  { name: "Docker", level: "intermediate", proficiency: 62, icon: "FaDocker" },
  { name: "GraphQL", level: "intermediate", proficiency: 60, icon: "FaProjectDiagram" },
  { name: "Rust", level: "intermediate", proficiency: 55, icon: "FaCog" },
]

export const education = [
  {
    institution: "Politeknik Perkapalan Negeri Surabaya",
    degree: "D4 Teknik Otomasi — Automation Engineering",
    period: "2022 — Present",
    description: "Focus on industrial automation, PLC, embedded systems, and IoT.",
  },
  {
    institution: "Himpunan Mahasiswa Teknik Otomasi",
    degree: "Active Member",
    period: "Feb 2024 — Dec 2024",
    description: "Student association for Automation Engineering at PPNS.",
  },
]

export const achievements = [
  {
    title: "Most Outstanding Vocational Student Representative",
    organization: "National Award",
    year: "2024",
  },
]

export const courses = [
  {
    title: "Claude Code in Action",
    platform: "Anthropic",
    date: "Mar 2026",
    skills: ["AI Engineering", "LLM Integration", "Agentic Systems", "Production AI Apps"],
    credentialUrl: "https://verify.skilljar.com/c/ya8wg6s3nfxx",
    image: "/images/certificates/claude-code.jpg",
  },
  {
    title: "Belajar Dasar AI",
    platform: "Dicoding Indonesia",
    date: "Nov 2025",
    skills: ["Python", "Machine Learning", "AI Fundamentals"],
    credentialUrl: "https://www.dicoding.com/certificates/QLZ969JJ7Z5D",
    image: "/images/certificates/dicoding-ai.png",
  },
]

export type ProjectTier = 'recent' | 'best' | 'normal'

export const projects: {
  title: string
  description: string
  tech: string[]
  url: string
  year: string
  tier: ProjectTier
  image: string
  category: 'current' | 'ai-ml' | 'iot' | 'plc'
}[] = [
  {
    category: "current",
    title: "Project Helios",
    description: "A real-time dashboard for monitoring distributed energy systems, handling 10k+ data points per second.",
    tech: ["Next.js", "TypeScript", "WebSocket", "D3.js"],
    url: "#",
    year: "2025",
    tier: "recent",
    image: "https://picsum.photos/seed/helios/800/600",
  },
  {
    category: "ai-ml",
    title: "Synth",
    description: "Open-source component library built on Radix UI primitives, designed for accessibility and developer experience.",
    tech: ["React", "TypeScript", "Storybook", "Vitest"],
    url: "#",
    year: "2024",
    tier: "best",
    image: "https://picsum.photos/seed/synth/800/600",
  },
  {
    category: "ai-ml",
    title: "Maritime AI",
    description: "ML-powered route optimization system that reduced fuel consumption by 18% for a regional shipping fleet.",
    tech: ["Python", "TensorFlow", "FastAPI", "PostgreSQL"],
    url: "#",
    year: "2024",
    tier: "best",
    image: "https://picsum.photos/seed/maritime/800/600",
  },
  {
    category: "iot",
    title: "Flora",
    description: "A plant care companion app with computer vision for disease detection and personalized care schedules.",
    tech: ["React Native", "Python", "PyTorch", "Firebase"],
    url: "#",
    year: "2023",
    tier: "normal",
    image: "https://picsum.photos/seed/flora/800/600",
  },
  {
    category: "ai-ml",
    title: "Nebula",
    description: "Cloud-native observability platform for distributed microservices with real-time tracing and metrics.",
    tech: ["Go", "Kubernetes", "Prometheus", "Grafana"],
    url: "#",
    year: "2025",
    tier: "normal",
    image: "https://picsum.photos/seed/nebula/800/600",
  },
  {
    category: "iot",
    title: "Cortex",
    description: "Edge AI inference engine optimized for low-power IoT devices with sub-10ms latency.",
    tech: ["Rust", "TensorFlow Lite", "MQTT", "ARM"],
    url: "#",
    year: "2024",
    tier: "normal",
    image: "https://picsum.photos/seed/cortex/800/600",
  },
  {
    category: "iot",
    title: "Zenith",
    description: "High-frequency trading simulator backtesting strategies across multiple asset classes in real-time.",
    tech: ["C++", "Python", "ZeroMQ", "Redis"],
    url: "#",
    year: "2025",
    tier: "normal",
    image: "https://picsum.photos/seed/zenith/800/600",
  },
  {
    category: "plc",
    title: "Ember",
    description: "Serverless WebSocket mesh for real-time collaborative editing supporting 10k concurrent users.",
    tech: ["TypeScript", "AWS Lambda", "DynamoDB", "CDK"],
    url: "#",
    year: "2024",
    tier: "normal",
    image: "https://picsum.photos/seed/ember/800/600",
  },
  {
    category: "plc",
    title: "Prism",
    description: "Declarative data visualization library for geospatial temporal datasets with GPU-accelerated rendering.",
    tech: ["WebGL", "D3.js", "React", "Node.js"],
    url: "#",
    year: "2023",
    tier: "normal",
    image: "https://picsum.photos/seed/prism/800/600",
  },
  {
    category: "plc",
    title: "Vector",
    description: "Autonomous drone swarm coordination platform using reinforcement learning for search-and-rescue missions.",
    tech: ["Python", "PyTorch", "ROS 2", "Gazebo"],
    url: "#",
    year: "2024",
    tier: "normal",
    image: "https://picsum.photos/seed/vector/800/600",
  },
]

export type ExperienceType = 'Industri' | 'Riset' | 'Organisasi' | 'Teknis'

export const experience: {
  role: string
  company: string
  period: string
  type: ExperienceType
  description: string
  years: string
}[] = [
  {
    role: "IIoT & Automation Engineering Intern",
    company: "PT Mokko Otomasi Indonesia",
    period: "Sep–Dec 2025",
    years: "2026",
    type: "Industri",
    description: "Assisted in developing IIoT and automation solutions for industrial clients, working with PLC programming, SCADA systems, and real-time data acquisition for manufacturing process optimization.",
  },
  {
    role: "Research Assistant — Geospatial & Maritime Navigation",
    company: "PPNS",
    period: "Sep 2024–Jan 2026",
    years: "2026",
    type: "Riset",
    description: "Conducted research on geospatial analysis and maritime navigation systems, processing satellite imagery and AIS data to support vessel tracking and route optimization studies.",
  },
  {
    role: "Research Assistant — Underwater Mapping & Drone Echosounder",
    company: "PPNS",
    period: "Feb–May 2025",
    years: "2025",
    type: "Riset",
    description: "Participated in underwater terrain mapping using drone-mounted echosounders, processing bathymetric data and contributing to research publications on shallow-water survey methods.",
  },
  {
    role: "CO-Chief Executive KOMINFO",
    company: "HIMA Teknik Otomasi",
    period: "Feb–Dec 2024",
    years: "2024",
    type: "Organisasi",
    description: "Led the information and communication division of the Automation Engineering student association, managing internal documentation, social media presence, and inter-departmental coordination.",
  },
  {
    role: "Chief of Media & Info",
    company: "Marine Robotic Community",
    period: "Jan–Dec 2023",
    years: "2023",
    type: "Organisasi",
    description: "Oversaw media and information strategies for the marine robotics community, producing technical documentation, promotional content, and coverage of robotics competitions and workshops.",
  },
  {
    role: "SAR Robot Programmer",
    company: "Marine Robotic Community",
    period: "Jan 2022–Jul 2023",
    years: "2022",
    type: "Teknis",
    description: "Developed control and navigation software for search-and-rescue robots, implementing sensor fusion, autonomous navigation algorithms, and remote operation interfaces for competitive robotics.",
  },
]

export const socialLinks = [
  { label: "GitHub", url: "https://github.com/aldozeno" },
  { label: "LinkedIn", url: "https://linkedin.com/in/aldozeno" },
  { label: "Twitter", url: "https://twitter.com/aldozeno" },
  { label: "Email", url: "mailto:hello@aldozeno.my.id" },
]

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]
