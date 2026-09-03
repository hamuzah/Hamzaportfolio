/* ============================================================
   Portfolio data — edit this file to add / update projects,
   certifications and links. Everything renders from here.
   Project categories: data | web | mobile | java
   ============================================================ */
window.PORTFOLIO = {
  profile: {
    name: "Kiggundu Hamuza",
    firstName: "Hamuza",
    roles: ["Data Analyst", "Data Scientist", "Full-Stack Developer", "Software Engineer", "Computer Scientist", "AI Engineer"],
    email: "kiggunduhamuza16@gmail.com",
    phone: "+256 755 687 985",
    whatsapp: "https://wa.me/256755687985",
    github: "https://github.com/hamuzah",
    linkedin: "#", // TODO: add your LinkedIn profile URL
    location: "Kampala – Rubaga, Uganda",
    cv: "KIGGUNDU_HAMUZA_CV.pdf" // copy of cv/KIGGUNDU_HAMUZA_CV.pdf kept inside portfolio/ so it deploys with the site
  },

  stats: [
    { value: 6, suffix: "+", label: "Years in Data & Tech" },
    { value: 25, suffix: "+", label: "Projects Shipped" },
    { value: 40, suffix: "+", label: "Dashboards Delivered" },
    { value: 15, suffix: "", label: "Certifications & Awards" }
  ],

  projects: [
    /* ---------------- Data & AI ---------------- */
    {
      slug: "ballot-analytics",
      title: "2026 General Elections – Ballot Production Analytics",
      category: "data", period: "2025 – 2026", role: "Group Data Analyst · Picfare Group",
      summary: "Production-tracking, quality-control and reconciliation analytics for a national ballot-paper printing programme.",
      description: "As Group Data Analyst I owned the data model that followed every ballot batch from print to dispatch across constituencies. Daily dashboards gave management and the client a single view of progress, quality-control outcomes and reconciliation status, so that nothing left the plant unaccounted for.",
      tags: ["Power BI", "SQL", "Python", "Excel", "Quality Control"],
      image: "assets/img/covers/ballot-analytics.jpg", links: [], featured: true
    },
    {
      slug: "afcon-pamoja",
      title: "AFCON Pamoja 2027 – Data Programme",
      category: "data", period: "2025 – Present", role: "Group Data Analyst · Picfare Group",
      summary: "Planning, procurement and delivery analytics with KPI dashboards for the Group's AFCON Pamoja 2027 work.",
      description: "Built the analytics layer for the Group's contribution to the AFCON Pamoja 2027 tournament programme: procurement and delivery tracking, milestone KPIs and weekly steering-committee reports that turn operational data into decisions.",
      tags: ["Power BI", "SQL", "Python", "Forecasting", "KPI Design"],
      image: "assets/img/covers/afcon-pamoja.jpg", links: [], featured: true
    },
    {
      slug: "picfare-dashboards",
      title: "Picfare Group Executive Dashboards",
      category: "data", period: "2024 – Present", role: "Group Data Analyst",
      summary: "Group-wide BI suite for Picfare Industries, Nytil, Henley Energies, Henley Properties, Drury Agro, Pic-Ed and Pan Africa Carriers.",
      description: "Designed and maintain the executive dashboard suite used by leadership across the Picfare Group of Companies: request volumes vs service level, revenue and cost-to-serve, customer satisfaction and retention, and cost-per-support trends. Trend analysis, forecasting and standardised reporting templates feed monthly strategic planning.",
      tags: ["Power BI", "SQL", "Python", "Excel", "Data Governance"],
      image: "assets/img/covers/picfare-dashboards.jpg", links: [], featured: true
    },
    {
      slug: "bom-routing",
      title: "BOM Routing & Costing Engine",
      category: "data", period: "2026", role: "Python Developer · Data Analyst",
      summary: "Python engine that builds bills of materials and production routings for manufacturing cost analysis.",
      description: "Two private repositories (BOM-master and BOM-Routing) that model multi-level bills of materials, work-centre routings and standard costs for the Group's manufacturing lines, exporting analysis-ready tables for the BI layer.",
      tags: ["Python", "pandas", "Manufacturing", "Costing"],
      image: "assets/img/covers/bom-routing.jpg", links: [], private: true
    },
    {
      slug: "edubot",
      title: "EdubotUg – AI Learning Assistant",
      category: "data", period: "2026", role: "AI Engineer · Full-Stack Developer",
      summary: "AI-powered tutoring assistant for Ugandan learners, built in TypeScript on top of large language models.",
      description: "Conversational study assistant that answers curriculum questions, generates practice exercises and summarises lessons. Built in TypeScript with prompt pipelines, safety guardrails and usage analytics.",
      tags: ["TypeScript", "Generative AI", "Prompt Engineering", "Next.js"],
      image: "assets/img/covers/edubot.jpg", links: [], private: true
    },
    {
      slug: "videoscript",
      title: "Video Script Automation",
      category: "data", period: "2026", role: "AI Engineer",
      summary: "Generates structured video scripts and shot lists from a brief using AI, in TypeScript.",
      description: "Automation tool that turns a short brief into a full video script, scene breakdown and voice-over text, with templates per content type and export to production formats.",
      tags: ["TypeScript", "Generative AI", "Automation"],
      image: "assets/img/covers/videoscript.jpg", links: [], private: true
    },

    /* ---------------- Web apps (live) ---------------- */
    {
      slug: "harvestly",
      title: "Harvestly – Farmer Marketplace Platform",
      category: "web", period: "2026", role: "Architect & Full-Stack Developer",
      summary: "Multi-vendor farmer marketplace: web shop, admin command centre, API and Android/iOS app.",
      description: "Farms list what they grow, buyers order from several farms in one basket, riders deliver, and every item traces back to the field it came from via a scannable QR code. Four surfaces in one monorepo: a Next.js 15 shop and admin portal, an Express + Prisma + Socket.IO API, an Expo mobile app and a shared design-token / RBAC package. Includes live delivery tracking, produce-box subscriptions, an eight-step farmer onboarding wizard, demand forecasting and per-audience AI assistants.",
      tags: ["Next.js 15", "React 19", "Tailwind v4", "Node / Express", "Prisma", "MongoDB", "Socket.IO", "TypeScript"],
      image: "assets/img/covers/harvestly.jpg",
      links: [{ label: "Live Site", url: "https://harvestly-web-ebon.vercel.app/" }], featured: true
    },
    {
      slug: "dms",
      title: "Group DMS – Document & Records Management",
      category: "web", period: "2026", role: "Full-Stack Developer",
      summary: "Enterprise document and records management system for the Joban Group: classified, retained, audited and disposed under policy.",
      description: "Authoritative register for every electronic and physical record across 10 group companies and 9 departments, with 83 record categories and 13 lifecycle stages. Multi-factor authentication, role-based access control, immutable audit trail, legal hold and retention scheduling.",
      tags: ["TypeScript", "Next.js", "RBAC", "MFA", "Audit Trail"],
      image: "assets/img/covers/dms.jpg",
      links: [{ label: "Live Site", url: "https://dms-liart-seven.vercel.app/login?next=%2F" }], featured: true
    },
    {
      slug: "design-library",
      title: "Joban Design Library & QR Portal",
      category: "web", period: "2026", role: "Full-Stack Developer",
      summary: "Secure QR-based design library for Joban's proprietary textile design collections.",
      description: "Employee portal where sales teams present textile design collections to clients. Every design carries a generated QR code for verification and tracking, with employee-ID login and device remembering.",
      tags: ["TypeScript", "QR Codes", "Next.js", "Authentication"],
      image: "assets/img/covers/design-library.jpg",
      links: [{ label: "Live Site", url: "https://design-libray-tau.vercel.app/login" }], featured: true
    },
    {
      slug: "eduskill",
      title: "Eduskill Online Learning Management System",
      category: "web", period: "2024 – Present", role: "Data Analyst & Software Engineer · Pic-Ed",
      summary: "Custom LMS for Pic-Ed's Eduskill programme with learner-engagement pipelines and real-time performance tracking.",
      description: "Architected and developed the Eduskill Online LMS for Pic-Ed: courses, enrolment, assessments and Google sign-in via Clerk. Integrated data pipelines for learner-engagement metrics so academic teams can track performance in real time and make evidence-based teaching improvements.",
      tags: ["Next.js", "TypeScript", "Clerk Auth", "Data Pipelines", "EdTech"],
      image: "assets/img/covers/eduskill.jpg",
      links: [{ label: "Live Site", url: "https://eduskill-mu.vercel.app/sign-in" }], featured: true
    },

    /* ---------------- Web apps (private repos) ---------------- */
    {
      slug: "document-qrcode",
      title: "Document QR Verification",
      category: "web", period: "2026", role: "Developer",
      summary: "Stamps official documents with QR codes that verify authenticity when scanned.",
      description: "Generates a unique QR code per document and a public verification page that confirms the document's issuer, date and integrity when scanned.",
      tags: ["HTML", "JavaScript", "QR Codes", "Verification"],
      image: "assets/img/covers/document-qrcode.jpg", links: [], private: true
    },
    {
      slug: "qrcode",
      title: "Joban QR Code Generator",
      category: "web", period: "2026", role: "Developer",
      summary: "Branded QR code generation tool for Joban products and marketing material.",
      description: "Bulk and single QR code generation with logo embedding, colour presets and downloadable print-ready assets.",
      tags: ["JavaScript", "QR Codes"],
      image: "assets/img/covers/qrcode.jpg", links: [], private: true
    },
    {
      slug: "connectjob",
      title: "ConnectJob",
      category: "web", period: "2026", role: "Front-End Developer",
      summary: "Job-matching web platform connecting employers with local talent.",
      description: "Listings, applications and employer profiles with a responsive front end.",
      tags: ["HTML", "CSS", "JavaScript"],
      image: "assets/img/covers/connectjob.jpg", links: [], private: true
    },
    {
      slug: "scheduleplan",
      title: "SchedulePlan",
      category: "web", period: "2026", role: "Developer",
      summary: "Team scheduling and shift-planning application.",
      description: "Calendar-based planner for shifts, tasks and resource allocation with conflict detection and exports.",
      tags: ["TypeScript", "React"],
      image: "assets/img/covers/scheduleplan.jpg", links: [], private: true
    },
    {
      slug: "edubee",
      title: "Edubee Frontend",
      category: "web", period: "2026", role: "Front-End Developer",
      summary: "Front end for the Edubee e-learning platform.",
      description: "Responsive React front end with course catalogue, lesson player and learner dashboard.",
      tags: ["JavaScript", "React", "EdTech"],
      image: "assets/img/covers/edubee.jpg", links: [], private: true
    },

    /* ---------------- Mobile apps ---------------- */
    {
      slug: "book-of-prayer",
      title: "Book of Prayer – Ekitabo Ky'Esswala",
      category: "mobile", period: "2026", role: "Flutter Developer",
      summary: "Offline, trilingual Islamic prayer-learning app built from a 1996 Luganda prayer book.",
      description: "The printed book was ingested into structured offline content: 9 chapters, 39 sections and 209 passages, each keeping the original Luganda, its Arabic, a transliteration, the author's rendering of meaning and every Qur'an and Hadith reference. English is an additional layer that never replaces the original. Shipped as Android APK and a Play Store bundle.",
      tags: ["Flutter", "Dart", "Offline-first", "Android", "iOS"],
      image: "assets/img/covers/book-of-prayer.jpg",
      links: [ /* { label: "Google Play", url: "https://play.google.com/store/apps/details?id=..." } */ ], featured: true
    },
    {
      slug: "harvestly-mobile",
      title: "Harvestly Farmers App",
      category: "mobile", period: "2026", role: "Mobile Developer",
      summary: "Android/iOS companion to Harvestly for farmers, shoppers and riders.",
      description: "Expo / React Native app with farmer onboarding, one-tap stock updates, order acceptance, live delivery tracking for shoppers and an optimised daily route for riders.",
      tags: ["Expo", "React Native", "TypeScript", "Maps"],
      image: "assets/img/covers/harvestly-mobile.jpg",
      links: [{ label: "Web Version", url: "https://harvestly-web-ebon.vercel.app/" }]
    },
    {
      slug: "sacco-app",
      title: "SACCO App",
      category: "mobile", period: "2026", role: "Mobile Developer",
      summary: "Savings and credit cooperative app: members, savings, loans and repayments.",
      description: "Member registration, savings deposits, loan applications and repayment schedules with statements and notifications for cooperative members and administrators.",
      tags: ["Mobile", "Fintech", "Flutter"],
      image: "assets/img/covers/sacco-app.jpg", links: [], private: true
    },
    {
      slug: "rent-app",
      title: "Rent Management App",
      category: "mobile", period: "2026", role: "Flutter Developer",
      summary: "Landlord and tenant app for units, rent collection, receipts and reminders.",
      description: "Dart / Flutter application that tracks properties and units, records rent payments, issues receipts and sends due-date reminders to tenants.",
      tags: ["Flutter", "Dart", "Mobile"],
      image: "assets/img/covers/rent-app.jpg", links: [], private: true
    },
    {
      slug: "movie-app",
      title: "Movie App",
      category: "mobile", period: "2025", role: "Mobile Developer",
      summary: "Browse, search and save movies with trailers and ratings.",
      description: "Mobile movie explorer backed by a public film API with search, details, trailers and a personal watchlist.",
      tags: ["Mobile", "REST API"],
      image: "assets/img/covers/movie-app.jpg", links: []
    },

    /* ---------------- Public GitHub projects ---------------- */
    {
      slug: "screenshot-pipeline",
      title: "Screenshot Pipeline",
      category: "web", period: "2024", role: "Developer",
      summary: "Web tool that automates capturing and processing website screenshots.",
      description: "React application with a GitHub Actions workflow for building a screenshot pipeline: submit URLs, capture and process screenshots automatically.",
      tags: ["React", "GitHub Actions", "Automation"],
      image: "assets/img/covers/screenshot-pipeline.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/-Web-development-Build-a-screenshot-pipeline" }]
    },
    {
      slug: "moviesearch",
      title: "Movie Search Redux",
      category: "web", period: "2024", role: "Developer",
      summary: "Movie search web application with Redux state management.",
      description: "Search movies through a public film API with results, details and state handled by Redux.",
      tags: ["React", "Redux", "REST API"],
      image: "assets/img/covers/moviesearch.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/moviesearchredux" }]
    },
    {
      slug: "texteditor",
      title: "Rich Text Editor",
      category: "web", period: "2024", role: "Developer",
      summary: "Browser-based text editor with formatting state managed by Redux.",
      description: "A React + Redux text editor with formatting controls and persistent document state.",
      tags: ["React", "Redux"],
      image: "assets/img/covers/texteditor.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/texteditor" }]
    },
    {
      slug: "instagram-clone",
      title: "Instagram Clone",
      category: "web", period: "2024", role: "Full-Stack Developer",
      summary: "Social photo-sharing app with authentication, feed, posts and profiles.",
      description: "Instagram-style application built with React, Redux Thunk, Firebase auth/storage and Axios.",
      tags: ["React", "Redux", "Firebase", "Axios"],
      image: "assets/img/covers/instagram-clone.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/instagram_clone" }]
    },
    {
      slug: "weatherapp",
      title: "Weather App",
      category: "web", period: "2024", role: "Developer",
      summary: "Live weather lookup by city using a public weather API.",
      description: "Lightweight weather application showing current conditions and forecast for any city.",
      tags: ["JavaScript", "Weather API"],
      image: "assets/img/covers/weatherapp.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/weatherapp" }]
    },
    {
      slug: "student-management",
      title: "Student Management System",
      category: "java", period: "2023", role: "Backend Developer",
      summary: "Java / Maven application for managing student records, courses and results.",
      description: "Java application with a Maven build that handles student registration, course enrolment and reporting.",
      tags: ["Java", "Maven", "MySQL"],
      image: "assets/img/covers/student-management.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/student-management-app" }]
    },
    {
      slug: "playlist",
      title: "Playlist App",
      category: "java", period: "2023", role: "Developer",
      summary: "Java application for creating and managing music playlists.",
      description: "Object-oriented Java playlist manager: add, remove, reorder and play tracks.",
      tags: ["Java", "OOP"],
      image: "assets/img/covers/playlist.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/playlist" }]
    },
    {
      slug: "bank-app",
      title: "Bank App",
      category: "java", period: "2023", role: "Developer",
      summary: "Console banking system with accounts, deposits, withdrawals and transfers.",
      description: "Java banking application demonstrating account management, transactions and validation logic.",
      tags: ["Java", "OOP"],
      image: "assets/img/covers/bank-app.jpg",
      links: [{ label: "GitHub", url: "https://github.com/hamuzah/Bank_App" }]
    }
  ],

  /* image = certificate scan shown in the pop-up; url = official verification page */
  certifications: [
    { name: "Google AI Professional Certificate", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "8 courses: AI Fundamentals, Brainstorming & Planning, Research & Insights, Writing & Communicating, Content Creation, Data Analysis, App Building, App Deployment.", url: "https://coursera.org/verify/professional-cert/0CWGDPNB6RKE", image: "assets/img/certs/google-ai-professional.jpg", featured: true },
    { name: "Google AI Essentials", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "5 courses on AI tools, prompting, responsible AI and productivity.", url: "https://coursera.org/verify/specialization/KR032BEPTZ68", image: "assets/img/certs/google-ai-essentials.jpg", featured: true },
    { name: "AI for App Deployment", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/GOO5GFE8JQPT", image: "assets/img/certs/ai-app-deployment.jpg" },
    { name: "AI for App Building", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/T8ME3CVR6A2E", image: "assets/img/certs/ai-app-building.jpg" },
    { name: "AI for Data Analysis", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/TAQLRT1O18RH", image: "assets/img/certs/ai-data-analysis.jpg" },
    { name: "AI for Content Creation", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/V6C6YXRNM61X", image: "assets/img/certs/ai-content-creation.jpg" },
    { name: "AI for Writing and Communicating", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/N7ZZNPO8NWHM", image: "assets/img/certs/ai-writing.jpg" },
    { name: "AI for Research and Insights", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/PWW0E4NH2W19", image: "assets/img/certs/ai-research.jpg" },
    { name: "AI for Brainstorming and Planning", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/AKPAF64SHRZC", image: "assets/img/certs/ai-brainstorming.jpg" },
    { name: "AI Fundamentals", issuer: "Google · Coursera", date: "Aug 2026", status: "Completed", detail: "", url: "https://coursera.org/verify/BPPH2ZZPMKCT", image: "assets/img/certs/ai-fundamentals.jpg" },
    { name: "Data Science with Artificial Intelligence", issuer: "WorldQuant University", date: "2024 – 2025", status: "Completed", detail: "", url: "", image: "" },
    { name: "Artificial Intelligence – Award for Excellence", issuer: "ALX Africa", date: "2024", status: "Completed", detail: "", url: "", image: "" },
    { name: "Data Analysis – Academic Star Medal", issuer: "Symbiosis SCDL via Pic-Ed Eduskill", date: "2024", status: "Completed", detail: "", url: "", image: "" },
    { name: "Full-Stack Development / Software Engineering", issuer: "AccioJob, India", date: "2022 – 2024", status: "Completed", detail: "", url: "", image: "" },
    { name: "Ethical Hacking & Cybersecurity", issuer: "Cisco Networking Academy", date: "2025 – Present", status: "In progress", detail: "", url: "", image: "" }
    /* To show an AI Engineer certificate: save the scan as assets/img/certs/ai-engineer.jpg and uncomment:
    , { name: "AI Engineer", issuer: "Issuer name", date: "2026", status: "Completed", detail: "", url: "", image: "assets/img/certs/ai-engineer.jpg" }
    */
  ]
};
