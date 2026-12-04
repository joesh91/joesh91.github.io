window.portfolioData = {
  profile: {
    name: "Shamal Gunathilake",
    title: "Associate Software Engineer",
    roles: ["Associate Software Engineer", "Java Developer", "Backend Engineer", "Linux & DevOps Learner"],
    intro: "Associate Software Engineer and final-year BIT student building Java enterprise applications, REST APIs and database-driven solutions.",
    email: "sas.eranga@gmail.com",
    github: "https://github.com/joesh91",
    linkedin: "https://linkedin.com/in/shamal-gunathilake",
    cv: "assets/cv/Shamal-Gunathilake-Associate-Software-Engineer-Resume.pdf"
  },
  skills: [
    { id: "LANG-01", category: "Programming languages", icon: "fa-code", status: "Established", items: ["Java 17", "PHP", "JavaScript", "Python"] },
    { id: "BE-02", category: "Java & backend", icon: "fa-server", status: "Established", items: ["Jakarta EE", "JAX-RS", "REST APIs", "JPA", "Hibernate", "JWT"] },
    { id: "DATA-03", category: "Databases", icon: "fa-database", status: "Established", items: ["PostgreSQL", "MySQL", "MongoDB"] },
    { id: "WEB-04", category: "Frontend development", icon: "fa-window-maximize", status: "Established", items: ["HTML5", "CSS3", "JavaScript", "Bootstrap"] },
    { id: "DEV-05", category: "Development tools", icon: "fa-toolbox", status: "Established", items: ["Maven", "WildFly", "Git", "GitHub", "Eclipse", "IntelliJ IDEA"] },
    { id: "NET-06", category: "Linux & networking", icon: "fa-terminal", status: "Learning", items: ["Ubuntu Linux", "Bash", "SSH", "DNS", "Routing", "Network troubleshooting"] },
    { id: "ARCH-07", category: "Architecture & data", icon: "fa-diagram-project", status: "Established", items: ["MVC", "Layered architecture", "Data structures", "Algorithms"] }
  ],
  projects: [
    {
      id: "loan-management",
      number: "01",
      title: "Loan Management System",
      category: "backend",
      status: "Academic project",
      overview: "A banking-focused full-stack loan management application for customer, user, staff, loan, review and payment workflows.",
      technologies: ["Java 17", "Jakarta EE", "JAX-RS", "JPA", "Hibernate", "PostgreSQL", "JWT"],
      visual: "fa-sack-dollar",
      github: "https://github.com/joesh91/Loan-Application-System",
      live: "",
      details: "Built with Java 17 and Jakarta EE using JAX-RS REST APIs, JPA/Hibernate persistence and PostgreSQL. JWT authentication and role-based authorization secure endpoints, while a layered Entity, DTO, DAO, Service and REST Resource architecture separates responsibilities. Includes a separate JavaScript and Bootstrap frontend."
    },
    {
      id: "loan-frontend",
      number: "02",
      title: "Loan Management Frontend",
      category: "web",
      status: "Academic project",
      overview: "A responsive frontend for the banking loan management system, integrated with backend REST APIs.",
      technologies: ["JavaScript", "HTML", "CSS", "Bootstrap"],
      visual: "fa-window-maximize",
      github: "https://github.com/joesh91/LoanApplication-Frontend",
      live: "",
      details: "Developed responsive interfaces for loan application and banking workflows and integrated them with the Jakarta EE backend REST APIs."
    },
    {
      id: "php-mvc",
      number: "03",
      title: "PHP MVC Full-Stack Application",
      category: "web",
      status: "Project",
      overview: "A full-stack PHP application structured according to the Model-View-Controller pattern.",
      technologies: ["PHP", "MVC", "HTML", "CSS", "JavaScript", "Database"],
      visual: "fa-code",
      github: "",
      live: "",
      details: "Separated application responsibilities into Model, View and Controller components while implementing backend functionality, database operations and integrated frontend interfaces."
    }
  ],
  workflow: [
    { title: "Requirements", icon: "fa-clipboard-list" },
    { title: "Architecture", icon: "fa-layer-group" },
    { title: "Development", icon: "fa-code" },
    { title: "Testing", icon: "fa-vial-circle-check" },
    { title: "Version Control", icon: "fa-code-branch" },
    { title: "Deployment", icon: "fa-cloud-arrow-up" },
    { title: "Continuous Improvement", icon: "fa-arrows-rotate" }
  ],
  experience: [
    { period: "September 2025 – Present", role: "Associate Software Engineer", organization: "Optimize Solutions, Sri Lanka", description: "Participating in application development and maintenance, implementing features, debugging defects and working with databases, APIs and application components." },
    { period: "September 2024 – August 2025", role: "Software Engineering Intern", organization: "Optimize Solutions, Sri Lanka", description: "Gained practical experience across the software development life cycle, applying Java, SQL, object-oriented concepts, Git and debugging in application development tasks." },
    { period: "August 2014 – April 2024", role: "Junior Executive I", organization: "Sampath Bank PLC", description: "Completed 10 years in banking operations across teller cash, cheque clearing, account opening, pawning and international operations, processing RTGS, CEFTS and SLIPS with strict operational controls." }
  ],
  education: [
    { period: "August 2024 – Present", degree: "Bachelor of Information Technology", institution: "University of Colombo School of Computing", description: "Final-year student; expected graduation in 2028. Studying software engineering, OOP, data structures and algorithms, database systems and computer networks." },
    { period: "Continuous", degree: "Professional development", institution: "Linux, DevOps and AI/ML", description: "Practising Ubuntu Linux, Bash, SSH, networking and troubleshooting. Learning Python and NumPy as part of an ongoing AI/ML journey." }
  ],
  interests: [
    { title: "Java enterprise development", icon: "fa-building" },
    { title: "Linux and DevOps", icon: "fa-terminal" },
    { title: "Software architecture", icon: "fa-diagram-project" },
    { title: "Networking", icon: "fa-network-wired" },
    { title: "Python and AI/ML", icon: "fa-brain" },
    { title: "Continuous professional development", icon: "fa-graduation-cap" }
  ]
};
