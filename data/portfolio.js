/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION (data/portfolio.js)
 * ============================================================================
 * Edit this file to update all content on your portfolio website.
 *
 * HOW TO USE:
 * - Replace any "[PLACEHOLDER]" text with your real information.
 * - Add or remove items in arrays (skills, projects, certifications, etc.)
 *   to dynamically add or remove cards on the page.
 * - Place your image/PDF files in the `assets/` folders and update the paths
 *   below (e.g. "assets/images/profile.jpg", "assets/documents/resume.pdf").
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // ==========================================================================
  // 1. PERSONAL INFORMATION & METADATA
  // ==========================================================================
  personal: {
    pageTitle: "R Hithesh Kumar — Cybersecurity Portfolio",
    brandName: "R HITHESH KUMAR",
    fullName: "R Hithesh Kumar",
    roleTitle: "Cybersecurity Enthusiast | B.Tech CSE — Cyber Security",
    location: "Chennai, Tamil Nadu, India",
    availabilityStatus: "STATUS: OPEN TO INTERNSHIPS & COLLABORATION",
    copyrightYear: "2026",
    footerTagline: "CIPHER & GRID // R HITHESH KUMAR — CYBERSECURITY PORTFOLIO",
  },

  // ==========================================================================
  // 2. RESUME & PROFILE IMAGE PATHS
  // ==========================================================================
  // Place your files in the `assets/` directory and update these paths.
  // Leave `profileImage` as "" to keep the clean placeholder frame.
  assets: {
    profileImage: "", // e.g., "assets/images/profile.jpg"
    profileImageAlt: "R Hithesh Kumar — Profile portrait",
    resumePdfPath: "assets/documents/Hithesh_Resume (2).pdf",
    resumeFileName: "R_Hithesh_Kumar_Resume.pdf",
  },

  // ==========================================================================
  // 3. HERO SECTION
  // ==========================================================================
  hero: {
    eyebrow: "00 // IDENTITY & SECURITY POSTURE",
    headlineLine1: "CYBERSECURITY",
    headlineHighlight: "ENTHUSIAST",
    headlineLine2: "& B.TECH CSE UNDERGRADUATE",
    subheadline:
      "Cybersecurity undergraduate at SRM IST Ramapuram with a strong foundation in networking, ethical hacking, and system security. Active in CTF competitions, hackathons, and cybersecurity research.",
    primaryCta: {
      label: "VIEW PROJECTS",
      href: "#projects",
    },
    secondaryCta: {
      label: "DOWNLOAD RESUME",
      href: "#resume",
    },
    telemetryCards: [
      {
        label: "PRIMARY FOCUS",
        value: "Networking, Ethical Hacking & System Security",
        accent: "electric-violet",
      },
      {
        label: "EDUCATION",
        value: "B.Tech CSE (Cyber Security) • CGPA 9.10",
        accent: "acid-lime",
      },
      {
        label: "LEADERSHIP",
        value: "Design Lead — DiSAI Student Chapter, SRMIST",
        accent: "cyber-cyan",
      },
    ],
  },

  // ==========================================================================
  // 4. ABOUT ME & CAREER OBJECTIVE
  // ==========================================================================
  about: {
    eyebrow: "01 // PROFILE",
    heading: "About Me",
    paragraphs: [
      "I am a Cybersecurity undergraduate at SRM Institute of Science and Technology (SRM IST Ramapuram) pursuing a B.Tech in Computer Science & Engineering (Cyber Security) with a CGPA of 9.10.",
      "I have a strong foundation in networking, ethical hacking, and system security, and I am a proven performer in virtual internship environments with recognition for exceptional delivery. I am also active in CTF competitions, hackathons, and cybersecurity research as Design Lead of the DiSAI Student Chapter.",
    ],
    objective: {
      eyebrow: "CAREER OBJECTIVE",
      text: "Seeking cybersecurity internships and engineering opportunities to apply threat analysis, vulnerability assessment, secure coding, and full-stack development skills to protect modern systems.",
    },
    quickFacts: [
      { label: "DEGREE", value: "B.Tech CSE (Cyber Security), 2024–2028" },
      { label: "LOCATION", value: "Chennai, Tamil Nadu, India" },
      { label: "CGPA", value: "9.10 (SRM IST Chennai)" },
      { label: "INTERESTS", value: "Ethical Hacking, CTFs, Full-Stack Security" },
    ],
  },

  // ==========================================================================
  // 5. TECHNICAL SKILLS (Add unlimited skill categories)
  // ==========================================================================
  skills: {
    eyebrow: "02 // CAPABILITIES",
    heading: "Technical Skills",
    categories: [
      {
        code: "01",
        title: "Cybersecurity",
        accent: "electric-violet",
        items: [
          "Network Security Basics",
          "Ethical Hacking Fundamentals",
          "Security Awareness",
          "Threat Analysis",
          "Vulnerability Assessment",
          "Secure Coding Practices",
        ],
      },
      {
        code: "02",
        title: "Programming & Web",
        accent: "acid-lime",
        items: ["Python", "HTML", "CSS", "MySQL", "JavaScript / Node.js", "React", "Express.js", "Tailwind CSS"],
      },
      {
        code: "03",
        title: "Tools & Software",
        accent: "cyber-cyan",
        items: ["VS Code", "AutoCAD", "MATLAB", "Gemini API", "LLM Prompt Engineering"],
      },
    ],
  },

  // ==========================================================================
  // 6. PROJECTS (Add unlimited projects)
  // ==========================================================================
  projects: {
    eyebrow: "03 // SELECTED WORK",
    heading: "Projects",
    filters: [
      { key: "all", label: "ALL" },
      { key: "appsec", label: "WEB & AUTH" },
      { key: "tooling", label: "AI & COLLABORATION" },
    ],
    items: [
      {
        id: "studyhive",
        code: "PRJ-01",
        category: "tooling",
        categoryLabel: "AI & COLLABORATION",
        title: "StudyHive — Collaborative Study & Resource Sharing Platform",
        summary:
          "Built a platform for students to share notes and study resources with authentication, upload/download, and topic-based tagging, paired with a responsive frontend and real-time collaboration features.",
        stack: ["React", "Node.js", "Python", "Gemini API", "LLM Prompt Engineering"],
        thumbnail: "",
        repoUrl: "https://github.com/Hitheshk-06",
        liveUrl: "#",
        caseStudyTitle: "StudyHive — Collaborative Study & Resource Sharing Platform",
        caseStudyDetails:
          "Built a platform for students to share notes and study resources with authentication, upload/download, and topic-based tagging. Designed a responsive frontend with real-time collaboration features using React, Node.js, Python, Gemini API, and LLM Prompt Engineering.",
      },
      {
        id: "dinedash",
        code: "PRJ-02",
        category: "appsec",
        categoryLabel: "WEB & AUTH",
        title: "DineDash — Online Food Ordering System",
        summary:
          "Built a full-stack ordering platform with a normalized (3NF) database, secure auth, role-based access, a multi-payment digital wallet (UPI, Card, COD), and an admin analytics dashboard.",
        stack: ["MySQL", "Node.js", "Express.js", "Tailwind CSS"],
        thumbnail: "",
        repoUrl: "https://github.com/Hitheshk-06",
        liveUrl: "#",
        caseStudyTitle: "DineDash — Online Food Ordering System",
        caseStudyDetails:
          "Built a full-stack ordering platform (MySQL, Node.js, Express.js, Tailwind CSS) with a normalized (3NF) database, secure authentication, and role-based access. Developed a digital wallet with multi-payment support (UPI, Card, COD) and an admin analytics dashboard; optimized SQL for sub-5ms local response times.",
      },
    ],
  },

  // ==========================================================================
  // 7. CERTIFICATIONS & LABS (Add unlimited certifications)
  // ==========================================================================
  certifications: {
    eyebrow: "04 // CREDENTIALS & TRAINING",
    heading: "Certifications",
    items: [
      {
        code: "CERT-01",
        title: "ISC2 Candidate",
        issuer: "ISC2",
        date: "Nov 2025 – Nov 2026",
        credentialId: "ISC2 Candidate",
        verifyUrl: "#",
        certificateFile: "",
      },
      {
        code: "CERT-02",
        title: "Foundations of Cybersecurity",
        issuer: "Google / Coursera",
        date: "Dec 2025",
        credentialId: "Coursera",
        verifyUrl: "#",
        certificateFile: "",
      },
      {
        code: "CERT-03",
        title: "CISCO Networking Basics",
        issuer: "Cisco Networking Academy",
        date: "2025",
        credentialId: "Cisco Networking Academy",
        verifyUrl: "#",
        certificateFile: "",
      },
      {
        code: "CERT-04",
        title: "Introduction to Java",
        issuer: "Coursera",
        date: "2025",
        credentialId: "Coursera",
        verifyUrl: "#",
        certificateFile: "",
      },
    ],
  },

  // ==========================================================================
  // 8. EDUCATION (Add unlimited degrees/programs)
  // ==========================================================================
  education: {
    eyebrow: "05 // ACADEMICS",
    heading: "Education",
    items: [
      {
        period: "2024 – 2028",
        degree: "B.Tech, Computer Science & Engineering (Cyber Security)",
        institution: "SRM Institute of Science and Technology (SRM IST Chennai)",
        details: "CGPA: 9.10",
      },
      {
        period: "2012 – 2024",
        degree: "Secondary & Higher Secondary Education",
        institution: "Velammal Vidhyashram, Surapet",
        details: "10th: 79.8% • 12th: 83%",
      },
    ],
  },

  // ==========================================================================
  // 9. EXPERIENCE & LEADERSHIP (Add unlimited roles)
  // ==========================================================================
  experience: {
    eyebrow: "06 // TRACK RECORD",
    heading: "Experience & Leadership",
    items: [
      {
        period: "Oct 2025 – Present",
        role: "Design Lead",
        organization: "DiSAI, Digital Security Association of India, SRMIST",
        highlights: [
          "Participate in cybersecurity workshops, CTF competitions, and security research initiatives.",
          "Collaborate on awareness campaigns and knowledge-sharing sessions on emerging threats.",
        ],
      },
      {
        period: "Jan 2025",
        role: "Cyber Security Intern",
        organization: "ShadowFox (Remote)",
        highlights: [
          "Completed a virtual internship covering threat analysis, vulnerability assessment, and secure coding practices.",
          "Identified security risks and applied preventive measures on practical, task-based assignments; recognized for exceptional performance.",
        ],
      },
    ],
  },

  // ==========================================================================
  // 10. ACHIEVEMENTS & HACKATHONS (Add unlimited achievements)
  // ==========================================================================
  achievements: {
    eyebrow: "07 // RECOGNITION & HACKATHONS",
    heading: "Achievements & Hackathons",
    items: [
      {
        badge: "01",
        title: "Dev Hub 1.0 Hackathon — VIT Chennai (Mar 2026)",
        description:
          "2-day inter-college hackathon; built a technology-driven solution in a team under time constraints.",
      },
      {
        badge: "02",
        title: "ShadowFox Virtual Internship Recognition (Jan 2025)",
        description:
          "Recognized for exceptional performance in identifying security risks and applying preventive measures on practical assignments.",
      },
    ],
  },

  // ==========================================================================
  // 11. RESUME SECTION
  // ==========================================================================
  resume: {
    eyebrow: "08 // CURRICULUM VITAE",
    heading: "Resume & Documentation",
    description:
      "View or download a complete PDF copy of my resume, including education, cybersecurity experience, projects, technical skills, and certifications.",
    viewButtonLabel: "PREVIEW RESUME",
    downloadButtonLabel: "DOWNLOAD PDF",
  },

  // ==========================================================================
  // 12. CONTACT & SOCIAL MEDIA LINKS
  // ==========================================================================
  contact: {
    eyebrow: "09 // INITIATE HANDSHAKE",
    heading: "Contact & Links",
    description:
      "Open to cybersecurity internships, CTF collaborations, and security engineering opportunities. Reach out via email or connect below.",
    email: "hitheshkumarofficial@gmail.com",
    phone: "+91 9360762918",
    socials: [
      { label: "GITHUB", url: "https://github.com/Hitheshk-06" },
      { label: "LINKEDIN", url: "https://www.linkedin.com/in/r-hithesh-kumar-938a81323" },
    ],
  },
};
