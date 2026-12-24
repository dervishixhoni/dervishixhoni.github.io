export const siteConfig = {
  name: "Xhoni Dërvishi",
  title: "Full-Stack Software Developer · Tirana, Albania",
  description:
    "Portfolio of Xhoni Dërvishi, a full-stack software developer in Tirana building e-commerce platforms with PHP, Laravel, WooCommerce, Vue/Nuxt, React and Google Cloud.",
  accentColor: "#1A2980",
  social: {
    email: "xhoni.dervishi.dev@gmail.com",
    linkedin: "https://www.linkedin.com/in/xhoni-d%C3%ABrvishi",
    github: "https://github.com/dervishixhoni",
  },
  aboutMe:
    "Full-stack software developer with 2+ years of experience building e-commerce platforms. I specialize in PHP (WordPress/WooCommerce, Laravel) with Vue/Nuxt and React/TypeScript frontends, deployed on Google Cloud, and I focus on fast storefronts and reliable integrations.",
  skills: [
    "PHP",
    "Laravel",
    "WordPress / WooCommerce",
    "Magento 2",
    "Vue / Nuxt",
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "Java / Spring Boot",
    "Go",
    "MySQL",
    "PostgreSQL",
    "BigQuery",
    "Firestore",
    "Meilisearch",
    "Google Cloud",
    "Docker",
    "GitHub Actions",
  ],
  projects: [
    {
      name: "VeloTrace",
      description:
        "Cycling route builder and Google Maps-to-GPX converter with elevation profiles from several DEM sources, climb detection, grade smoothing and Google Drive route storage",
      link: "https://github.com/dervishixhoni/VeloTrace",
      skills: ["React 19", "TypeScript", "Node/Express", "Cloud Run"],
    },
    {
      name: "PREYON Silent Claw TKL",
      description:
        "Linux CLI and GTK app for a keyboard whose vendor ships only Windows software, built on a reverse-engineered protocol over USB and the 2.4 GHz dongle: lighting, settings, clock sync and screen uploads, shipped through a signed pacman repository",
      link: "https://github.com/dervishixhoni/PreyonSilentClawTKL",
      skills: ["Go", "GTK 4", "libadwaita"],
    },
    {
      name: "Lenovo Y Gaming Mouse",
      description:
        "Linux CLI and GTK app for the Lenovo Y Gaming mouse over hidraw: polling rate, DPI stages, LED effects and live DPI-button sync, shipped through a signed pacman repository",
      link: "https://github.com/dervishixhoni/LenovoYGamingMouse",
      skills: ["Go", "GTK 4", "libadwaita"],
    },
    {
      name: "Movie Recommendation",
      description:
        "Spring Boot MVC app using the TMDb API for movie search and trailers, with Thymeleaf views, BCrypt auth, email verification and MySQL watchlists via Spring Data JPA",
      link: "https://github.com/dervishixhoni/MovieAppSpring",
      skills: ["Java 21", "Spring Boot", "MySQL"],
    },
    {
      name: "News Aggregator",
      description:
        "Flask app aggregating live NewsAPI headlines with keyword search and a responsive Bootstrap UI",
      link: "https://github.com/dervishixhoni/SoloProjectNewsApp",
      skills: ["Python", "Flask", "Bootstrap"],
    },
  ],
  experience: [
    {
      company: "NMC Soft · Tirana, Albania",
      title: "Full Stack Software Developer",
      dateRange: "Nov 2025 - Present",
      bullets: [
        "Develop WooCommerce stores for international retail brands (Prénatal, Toys Center, Bimbostore) on a Bedrock-based WordPress stack, delivering returns/RMA, order cancellation, gift card and checkout features",
        "Built headless Nuxt 3 storefronts (Vue, TypeScript, Tailwind CSS) on WooCommerce with customer accounts, store pickup, multi-language support, geolocation-based pricing and SEO structured data",
        "Develop Laravel modules integrating the stores with Microsoft Dynamics 365, product feeds, shipment tracking, coupon monitoring and stock updates",
        "Built React/TypeScript back-office dashboards on Firebase for store reservations, order lookup and returns, plus a Next.js catalog builder backed by Firestore and Cloud Storage",
        "Implemented Meilisearch product search and Python reporting jobs on BigQuery; deploy with Docker and GitHub Actions to Cloud Run and Cloud Functions",
      ],
    },
    {
      company: "ScandiWeb · Remote",
      title: "Full Stack Web Developer",
      dateRange: "Sep 2024 - Oct 2025",
      bullets: [
        "Developed Magento 2 e-commerce solutions, building responsive frontends with React.js and Hyvä themes",
        "Implemented frontend and backend features with complex business logic, collaborating with cross-functional teams on performance, code quality and security",
      ],
    },
  ],
  certifications: [
    {
      name: "Professional Cloud Developer",
      issuer: "Google Cloud",
      date: "Oct 2026",
      link: "https://www.credly.com/badges/0c68039d-72f4-4980-ad9e-61394d00e1d6/public_url",
      bullets: [
        "Deploying apps: Cloud Run, Cloud Functions, Docker, Artifact Registry, CI/CD pipelines",
        "Data and security: Cloud SQL, Firestore, BigQuery, Pub/Sub, Cloud Tasks, IAM, Secret Manager",
      ],
    },
  ],
  education: [
    {
      school: "Epoka University",
      degree: "Bachelor in Computer Engineering",
      dateRange: "2024",
      achievements: [
        "Courses include OOP, Data Structures, and Software Engineering using Python, Java and JavaScript",
      ],
    },
    {
      school: "Coding Dojo",
      degree: "Full-Stack Developer Certificate",
      dateRange: "2023",
      achievements: ["Accelerated full-stack training program in Python"],
    },
  ],
};
