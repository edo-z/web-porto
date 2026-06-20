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
    'about.courses.title': 'Course I Have Been Complete',
    'about.courses.subtitle': 'Each certificate represents a step in understanding what machines can learn — and what I have yet to teach them.',
    'about.courses.journey.part1': 'Every system I build begins not with code, but with a question —',
    'about.courses.journey.part2': '— what should this machine understand that I have not yet taught it.',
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

    'experience.0.description': 'Assisted in developing IIoT and automation solutions for industrial clients, working with PLC programming, SCADA systems, and real-time data acquisition for manufacturing process optimization.',
    'experience.1.description': 'Conducted research on geospatial analysis and maritime navigation systems, processing satellite imagery and AIS data to support vessel tracking and route optimization studies.',
    'experience.2.description': 'Participated in underwater terrain mapping using drone-mounted echosounders, processing bathymetric data and contributing to research publications on shallow-water survey methods.',
    'experience.3.description': 'Led the information and communication division of the Automation Engineering student association, managing internal documentation, social media presence, and inter-departmental coordination.',
    'experience.4.description': 'Oversaw media and information strategies for the marine robotics community, producing technical documentation, promotional content, and coverage of robotics competitions and workshops.',
    'experience.5.description': 'Developed control and navigation software for search-and-rescue robots, implementing sensor fusion, autonomous navigation algorithms, and remote operation interfaces for competitive robotics.',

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
    'about.courses.title': 'Course I Have Been Complete',
    'about.courses.subtitle': 'Setiap sertifikat adalah langkah dalam memahami apa yang bisa dipelajari mesin — dan apa yang belum saya ajarkan pada mereka.',
    'about.courses.journey.part1': 'Setiap sistem yang saya bangun tidak dimulai dari kode, melainkan dari sebuah pertanyaan —',
    'about.courses.journey.part2': '— apa yang harus dipahami mesin ini yang belum saya ajarkan.',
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

    'experience.0.description': 'Membantu mengembangkan solusi IIoT dan otomasi untuk klien industri, bekerja dengan pemrograman PLC, sistem SCADA, dan akuisisi data real-time untuk optimasi proses manufaktur.',
    'experience.1.description': 'Melakukan riset analisis geospasial dan sistem navigasi maritim, memproses citra satelit dan data AIS untuk mendukung studi pelacakan kapal dan optimasi rute.',
    'experience.2.description': 'Berpartisipasi dalam pemetaan dasar laut menggunakan echosounder drone, memproses data batimetri dan berkontribusi pada publikasi riset tentang metode survei perairan dangkal.',
    'experience.3.description': 'Memimpin divisi informasi dan komunikasi himpunan mahasiswa Teknik Otomasi, mengelola dokumentasi internal, media sosial, dan koordinasi antar departemen.',
    'experience.4.description': 'Mengawasi strategi media dan informasi komunitas robotika maritim, memproduksi dokumentasi teknis, konten promosi, dan liputan kompetisi serta workshop robotika.',
    'experience.5.description': 'Mengembangkan perangkat lunak kendali dan navigasi untuk robot search-and-rescue, mengimplementasikan sensor fusion, algoritma navigasi otonom, dan antarmuka operasi jarak jauh untuk robotika kompetitif.',

    'locale': 'id_ID',
    'html.lang': 'id',
  },
}

export default translations
