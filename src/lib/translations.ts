export type Lang = 'en' | 'id'

type TranslationValue = string | string[]

const translations: Record<Lang, Record<string, TranslationValue>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',

    'hero.tagline': 'Crafting innovative solutions at the intersection of AI and IoT.',
    'hero.cta.work': 'View my work',
    'hero.cta.contact': 'Get in touch',

    'about.label': 'About',
    'about.heading': 'Ewaldo Zenobia',
    'about.skills': 'Skills & Technologies',

    'projects.label': 'Work',
    'projects.heading': 'Selected Projects',
    'projects.description': "A curated selection of projects I've built and contributed to.",

    'experience.label': 'Career',
    'experience.heading': 'Experience',

    'contact.label': 'Contact',
    'contact.heading': "Let's work together",
    'contact.description': "Have a project in mind or just want to say hello? I'm always open to new opportunities.",
    'contact.cta': 'Say Hello',

    'footer.heading.part1': "Let's build",
    'footer.heading.part2': 'together.',
    'footer.email': 'Email',
    'footer.schedule': 'Schedule',
    'footer.cta': 'Send a message',
    'footer.social': 'Social',
    'footer.copyright': '\u00A9 {year} {name} \u2014 Available for freelance & contracts',

    'alt.skip': 'Skip to content',
    'alt.profile': 'Ewaldo Zenobia profile photo',
    'alt.dock': 'Application dock',

    'about.bio': [
      'I am a passionate AIoT Electrical Engineer and AI/ML Developer with a knack for creating innovative solutions that blend artificial intelligence with the Internet of Things. My journey began in the world of electrical engineering, where I developed a strong foundation in hardware design and embedded systems. Over time, my curiosity led me to explore the realm of software development, particularly in AI and machine learning.',
      'With a background in both hardware and software, I thrive on bridging the gap between the physical and digital worlds. I have experience working on projects that involve real-time data processing, predictive analytics, and intelligent automation. My goal is to leverage my skills to build smart systems that can improve efficiency, enhance user experiences, and drive innovation across various industries.',
    ],
    'about.location': 'Based in {location}',
    'about.currentProjects': 'Recent Projects',
    'about.education': 'Education',
    'about.skills.proficiency': 'Skill Proficiency',
    'about.achievements': 'Achievements',
    'about.project.architecture': 'ARCHITECTURE',
    'about.project.techStack': 'TECH STACK',
    'about.project.description': 'Prototyping an autonomous AI layer on top of existing SCADA infrastructure. The system ingests PDF manuals via PyMuPDF, chunks with a sliding-window approach, embeds with sentence-transformers, and stores in Pinecone for semantic retrieval. A cross-encoder reranker refines results before LLM generation via OpenRouter.',
    'about.level.expert': 'Expert',
    'about.level.advanced': 'Advanced',
    'about.level.intermediate': 'Intermediate',

    'projects.0.description': 'A real-time dashboard for monitoring distributed energy systems, handling 10k+ data points per second.',
    'projects.1.description': 'Open-source component library built on Radix UI primitives, designed for accessibility and developer experience.',
    'projects.2.description': 'ML-powered route optimization system that reduced fuel consumption by 18% for a regional shipping fleet.',
    'projects.3.description': 'A plant care companion app with computer vision for disease detection and personalized care schedules.',
    'projects.4.description': 'Cloud-native observability platform for distributed microservices with real-time tracing and metrics.',
    'projects.5.description': 'Edge AI inference engine optimized for low-power IoT devices with sub-10ms latency.',
    'projects.6.description': 'High-frequency trading simulator backtesting strategies across multiple asset classes in real-time.',
    'projects.7.description': 'Serverless WebSocket mesh for real-time collaborative editing supporting 10k concurrent users.',
    'projects.8.description': 'Declarative data visualization library for geospatial temporal datasets with GPU-accelerated rendering.',
    'projects.9.description': 'Autonomous drone swarm coordination platform using reinforcement learning for search-and-rescue missions.',

    'experience.0.description': 'Leading the platform team, architecting micro-frontend infrastructure and establishing frontend best practices across 6 product squads.',
    'experience.1.description': 'Built custom web applications for enterprise clients. Delivered 15+ projects on time while mentoring junior developers.',
    'experience.2.description': "Developed the company's flagship SaaS product from MVP to 50k users. Implemented real-time collaboration features using WebSockets.",
    'experience.3.description': 'Started career building responsive WordPress sites and custom themes. Transitioned to React-based SPA development.',

    'locale': 'en_US',
    'html.lang': 'en',
  },

  id: {
    'nav.home': 'Beranda',
    'nav.about': 'Tentang',
    'nav.work': 'Proyek',
    'nav.experience': 'Pengalaman',
    'nav.contact': 'Kontak',

    'hero.tagline': 'Menciptakan solusi inovatif di persimpangan AI dan IoT.',
    'hero.cta.work': 'Lihat karyaku',
    'hero.cta.contact': 'Hubungi aku',

    'about.label': 'Tentang',
    'about.heading': 'Ewaldo Zenobia',
    'about.skills': 'Keahlian & Teknologi',

    'projects.label': 'Proyek',
    'projects.heading': 'Proyek Pilihan',
    'projects.description': 'Kumpulan proyek pilihan yang telah saya bangun dan kontribusikan.',

    'experience.label': 'Karir',
    'experience.heading': 'Pengalaman',

    'contact.label': 'Kontak',
    'contact.heading': 'Mari bekerja sama',
    'contact.description': 'Punya proyek atau hanya ingin menyapa? Saya selalu terbuka untuk kesempatan baru.',
    'contact.cta': 'Sapa Aku',

    'footer.heading.part1': 'Mari bangun',
    'footer.heading.part2': 'bersama.',
    'footer.email': 'Email',
    'footer.schedule': 'Jadwal',
    'footer.cta': 'Kirim pesan',
    'footer.social': 'Sosial',
    'footer.copyright': '\u00A9 {year} {name} \u2014 Tersedia untuk freelance & kontrak',

    'alt.skip': 'Lewati ke konten',
    'alt.profile': 'Foto profil Ewaldo Zenobia',
    'alt.dock': 'Dock aplikasi',

    'about.bio': [
      'Saya seorang AIoT Electrical Engineer dan AI/ML Developer yang bersemangat menciptakan solusi inovatif yang menggabungkan kecerdasan buatan dengan Internet of Things. Perjalanan saya dimulai di dunia teknik elektro, di mana saya mengembangkan fondasi yang kuat dalam desain perangkat keras dan sistem embedded. Seiring waktu, rasa ingin tahu saya membawa saya untuk menjelajahi dunia pengembangan perangkat lunak, terutama dalam AI dan machine learning.',
      'Dengan latar belakang di perangkat keras dan perangkat lunak, saya unggul dalam menjembatani kesenjangan antara dunia fisik dan digital. Saya memiliki pengalaman mengerjakan proyek yang melibatkan pemrosesan data real-time, analitik prediktif, dan otomatisasi cerdas. Tujuan saya adalah memanfaatkan keterampilan saya untuk membangun sistem pintar yang dapat meningkatkan efisiensi, meningkatkan pengalaman pengguna, dan mendorong inovasi di berbagai industri.',
    ],
    'about.location': 'Berbasis di {location}',
    'about.currentProjects': 'Proyek Terbaru',
    'about.education': 'Pendidikan',
    'about.skills.proficiency': 'Tingkat Penguasaan',
    'about.achievements': 'Pencapaian',
    'about.project.architecture': 'ARSITEKTUR',
    'about.project.techStack': 'TEKNOLOGI',
    'about.project.description': 'Prototipe lapisan AI otonom di atas infrastruktur SCADA. Sistem menyerap PDF manual via PyMuPDF, memotong dengan sliding-window, membuat embedding dengan sentence-transformers, dan menyimpan di Pinecone untuk pencarian semantik. Cross-encoder reranker menyempurnakan hasil sebelum generasi LLM via OpenRouter.',
    'about.level.expert': 'Ahli',
    'about.level.advanced': 'Lanjutan',
    'about.level.intermediate': 'Menengah',

    'projects.0.description': 'Dashboard real-time untuk memonitor sistem energi terdistribusi, menangani 10rb+ titik data per detik.',
    'projects.1.description': 'Library komponen open-source berbasis primitif Radix UI, dirancang untuk aksesibilitas dan pengalaman developer.',
    'projects.2.description': 'Sistem optimasi rute bertenaga ML yang mengurangi konsumsi bahan bakar sebesar 18% untuk armada pengiriman regional.',
    'projects.3.description': 'Aplikasi pendamping perawatan tanaman dengan computer vision untuk deteksi penyakit dan jadwal perawatan personal.',
    'projects.4.description': 'Platform observabilitas cloud-native untuk mikroservice terdistribusi dengan tracing dan metrik real-time.',
    'projects.5.description': 'Mesin inferensi AI edge yang dioptimalkan untuk perangkat IoT daya rendah dengan latensi di bawah 10ms.',
    'projects.6.description': 'Simulator trading frekuensi tinggi untuk backtesting strategi di berbagai kelas aset secara real-time.',
    'projects.7.description': 'Mesh WebSocket serverless untuk pengeditan kolaboratif real-time mendukung 10rb pengguna konkuren.',
    'projects.8.description': 'Library visualisasi data deklaratif untuk dataset geospasial temporal dengan rendering dipercepat GPU.',
    'projects.9.description': 'Platform koordinasi swarm drone otonom menggunakan reinforcement learning untuk misi search-and-rescue.',

    'experience.0.description': 'Memimpin tim platform, merancang infrastruktur micro-frontend dan menetapkan praktik terbaik frontend di 6 regu produk.',
    'experience.1.description': 'Membangun aplikasi web kustom untuk klien enterprise. Mengirimkan 15+ proyek tepat waktu sambil membimbing developer junior.',
    'experience.2.description': 'Mengembangkan produk SaaS unggulan perusahaan dari MVP hingga 50rb pengguna. Mengimplementasikan fitur kolaborasi real-time menggunakan WebSockets.',
    'experience.3.description': 'Memulai karir membangun WordPress sites responsif dan tema kustom. Bertransisi ke pengembangan SPA berbasis React.',

    'locale': 'id_ID',
    'html.lang': 'id',
  },
}

export default translations
