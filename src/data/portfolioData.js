export const portfolioData = {
  personal: {
    name: "Prince Shakya",
    title: "AI & Machine Learning Enthusiast",
    subtitle: "Software Developer",
    tagline: "Building intelligent systems and real-world AI solutions",
    email: "shakyaprince783@gmail.com",
    phone: "9258349287",
    location: "Lucknow, Uttar Pradesh, India",
    linkedin: "https://www.linkedin.com/in/princeshakya783/",
    github: "https://github.com/prince-shakya",
    resumeUrl: "/resume.html",
  },

  about: {
    summary:
      "I am a passionate Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, currently pursuing my B.Tech at Khwaja Moinuddin Chishti Language University. With a strong foundation in Python, data science, and applied ML, I design and build intelligent systems that solve real-world challenges — from healthcare diagnostics to multilingual communication tools. I am deeply motivated by the transformative potential of AI and actively seek opportunities to innovate at the intersection of technology and human impact.",
    highlights: [
      "Specialized in AI, Machine Learning & Deep Learning",
      "Experience with Computer Vision & Natural Language Processing",
      "Hands-on with Cloud Security & Automation",
      "Strong problem-solving and analytical mindset",
    ],
    stats: [
      { label: "Projects Built", value: "5+" },
      { label: "Technologies", value: "15+" },
      { label: "Certifications", value: "3+" },
      { label: "CGPA", value: "7.47" },
    ],
  },

  skills: {
    Programming: [
      { name: "Python", level: 90, icon: "SiPython" },
      { name: "JavaScript", level: 75, icon: "SiJavascript" },
      { name: "C++", level: 65, icon: "SiCplusplus" },
    ],
    "Web Development": [
      { name: "HTML5", level: 85, icon: "SiHtml5" },
      { name: "CSS3", level: 80, icon: "SiCss3" },
      { name: "React.js", level: 70, icon: "SiReact" },
    ],
    Database: [
      { name: "MySQL", level: 80, icon: "SiMysql" },
      { name: "SQLite", level: 70, icon: "SiSqlite" },
    ],
    "AI & ML": [
      { name: "Machine Learning", level: 88, icon: "SiScikitlearn" },
      { name: "Deep Learning", level: 78, icon: "SiTensorflow" },
      { name: "Computer Vision", level: 75, icon: "SiOpencv" },
      { name: "NLP", level: 72, icon: "SiHuggingface" },
    ],
    Tools: [
      { name: "Cloud Computing", level: 70, icon: "SiGooglecloud" },
      { name: "Cyber Security", level: 68, icon: "SiKalilinux" },
      { name: "Shell Scripting", level: 72, icon: "SiGnubash" },
      { name: "Git & GitHub", level: 82, icon: "SiGit" },
    ],
  },

  projects: [
    {
      id: 1,
      title: "Heart Disease Prediction System",
      category: "Healthcare AI",
      accentColor: "#00d4ff",
      description:
        "A machine learning classification system that predicts heart disease risk based on patient health parameters. Leverages multiple ML algorithms to deliver accurate, data-driven diagnostic insights — empowering healthcare professionals with intelligent decision support.",
      tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      highlights: [
        "Multi-algorithm comparison for best accuracy",
        "Trained on clinical patient dataset",
        "Feature importance visualization",
        "Interactive prediction dashboard",
      ],
      github: "https://github.com/prince-shakya/heart-disease-prediction",
      featured: true,
    },
    {
      id: 2,
      title: "Smart Travel Translator",
      category: "NLP / AI",
      accentColor: "#7c3aed",
      description:
        "An AI-powered real-time multilingual translation platform built for travelers. Supports seamless speech-to-text and text-to-speech translation across multiple languages, breaking communication barriers on the go.",
      tech: ["Python", "NLP", "Speech Recognition", "Google Translate API", "Flask"],
      highlights: [
        "Real-time speech-to-text pipeline",
        "Supports 20+ languages",
        "Voice output with TTS",
        "Offline-friendly architecture",
      ],
      github: "https://github.com/prince-shakya/smart-travel-translator",
      featured: true,
    },
    {
      id: 3,
      title: "AI Animal Detector Alarm System",
      category: "Computer Vision",
      accentColor: "#f59e0b",
      description:
        "A real-time computer vision system that detects animals in live camera feeds and triggers automated safety alerts. Designed for agricultural and wildlife monitoring scenarios, ensuring proactive protection through intelligent surveillance.",
      tech: ["Python", "OpenCV", "YOLO", "TensorFlow", "Raspberry Pi"],
      highlights: [
        "Real-time YOLO object detection",
        "Automated alarm triggering",
        "Supports multiple animal classes",
        "Low-latency edge deployment",
      ],
      github: "https://github.com/prince-shakya/animal-detector-alarm",
      featured: true,
    },
    {
      id: 4,
      title: "Library Management System",
      category: "Full Stack",
      accentColor: "#10b981",
      description:
        "A comprehensive library management application built with Python and MySQL. Enables librarians to manage books, members, and transactions via an intuitive interface with full CRUD functionality and search capabilities.",
      tech: ["Python", "MySQL", "Tkinter", "SQLite", "CRUD"],
      highlights: [
        "Full CRUD operations",
        "Member & book tracking",
        "Due date and fine calculation",
        "GUI with Tkinter",
      ],
      github: "https://github.com/prince-shakya/library-management",
      featured: false,
    },
    {
      id: 5,
      title: "Real-Time Weather App",
      category: "Web Development",
      accentColor: "#ec4899",
      description:
        "A dynamic weather application that fetches live meteorological data via public APIs. Features a clean, responsive interface with location search, temperature units toggle, and animated weather icons.",
      tech: ["HTML5", "CSS3", "JavaScript", "OpenWeather API", "REST APIs"],
      highlights: [
        "Live weather data fetching",
        "Location-based auto-detection",
        "5-day forecast view",
        "Animated weather conditions",
      ],
      github: "https://github.com/prince-shakya/weather-app",
      featured: false,
    },
  ],

  experience: [
    {
      year: "2024",
      title: "Cloud Security Analyst Training",
      organization: "NEMI & IIT Indore",
      type: "Certification",
      description:
        "Completed intensive training in cloud security fundamentals, threat analysis, and security best practices in collaboration between NEMI and the prestigious IIT Indore. Gained hands-on experience with cloud infrastructure protection.",
      icon: "shield",
      color: "#00d4ff",
    },
    {
      year: "2023",
      title: "Samsung Innovation Campus",
      organization: "Samsung",
      type: "Certification",
      description:
        "Completed Samsung's global innovation and technology program, gaining expertise in AI/ML fundamentals, IoT, and cutting-edge technology applications. Awarded certification upon successful program completion.",
      icon: "star",
      color: "#7c3aed",
    },
    {
      year: "2023",
      title: "GUVI Workshop Participant",
      organization: "GUVI — IIT Madras",
      type: "Workshop",
      description:
        "Actively participated in hands-on technical workshops organized by GUVI (powered by IIT Madras), covering practical applications of AI, Python programming, and data science methodologies.",
      icon: "code",
      color: "#10b981",
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering (AI & ML)",
      university: "Khwaja Moinuddin Chishti Language University",
      location: "Lucknow, Uttar Pradesh",
      duration: "2022 — 2026",
      cgpa: "7.47",
      semester: "7th Semester",
      highlights: [
        "Specialization in Artificial Intelligence & Machine Learning",
        "Core subjects: Deep Learning, Computer Vision, NLP, Data Structures",
        "Active participant in hackathons and coding competitions",
      ],
    },
  ],
};
