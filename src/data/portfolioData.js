export const portfolioData = {
  brand: "Bhone Pyae Aye",
  name: "Bhone Pyae Aye",
  title: "Educator & Creator",
  tagline: "Premium education meets bleeding-edge technology.",
  bio: "I architect digital learning experiences and production-grade software — from GED exam mastery to robotics labs and machine learning platforms that solve real-world problems.",
  email: "kobhonepyaeaye@gmail.com",

  social: {
    github: "https://github.com/morganbhone",
    facebook: "https://www.facebook.com/share/1GoRC5KjUA/?mibextid=wwXIfr",
    telegram: "https://t.me/morganbhone",
  },

  stats: [
    { label: "NCC L4 Diploma in Computing", value: "Global Top 1", suffix: "" },
    { label: "GED Prep Success Rate", value: "95", suffix: "%" },
    { label: "Learners Reached", value: "2.5K", suffix: "+" },
    { label: "Projects Shipped", value: "12", suffix: "+" },
  ],

  gateways: [
    {
      title: "GED Prep",
      subtitle: "Strategic exam mastery",
      description: "Intensive classes, proven shortcuts, and mock systems engineered for first-attempt success.",
      path: "/ged",
      accent: "from-violet-500/20 to-purple-900/20",
      icon: "book",
    },
    {
      title: "ICT & Robotics",
      subtitle: "Future-ready engineering",
      description: "From Python logic to hardware builds — youth and adult programs that ship real projects.",
      path: "/tech",
      accent: "from-cyan-500/20 to-teal-900/20",
      icon: "cpu",
    },
  ],

  featured: {
    badge: "Latest Build",
    title: "Real-Time Currency Recognition System",
    description: "ML-powered web app identifying local currency via webcam — built to assist visually impaired users with instant, accurate recognition.",
    tags: ["React", "Python", "TensorFlow"],
    link: "/tech",
  },

  gedOfferings: [
    {
      title: "Intensive Subject Classes",
      items: ["Social Studies", "Mathematics", "Science"],
    },
    {
      title: "Elite Methodologies",
      items: ["Shortcut logic frameworks", "Exam-cracking strategies", "Time-management systems", "Confidence-building drills"],
    },
    {
      title: "Premium Inclusions",
      items: ["Exclusive digital resources", "Rigorous mock test systems", "1-on-1 progress reviews", "Score report analysis"],
    },
  ],

  gedResults: [
    { id: 1, student: "A.K.", score: "175+", subject: "Mathematics", quote: "Passed on my first try — the mock tests were identical to the real exam." },
    { id: 2, student: "J.M.", score: "170+", subject: "Social Studies", quote: "The shortcut logic saved me hours. Morgan makes complex topics feel simple." },
    { id: 3, student: "R.T.", score: "180+", subject: "RLA", quote: "Best investment I made. Structured, intense, and genuinely caring instruction." },
    { id: 4, student: "S.L.", score: "165+", subject: "Science", quote: "From failing practice tests to passing in 6 weeks. Unreal transformation." },
    { id: 5, student: "D.W.", score: "172+", subject: "Mathematics", quote: "The strategies aren't generic — they're built for how the GED actually tests you." },
    { id: 6, student: "M.P.", score: "178+", subject: "Full Battery", quote: "Enrolled skeptical, left with four passes and a new career path." },
  ],

  techCurriculum: [
    {
      title: "Youth Programs",
      description: "Foundational coding, logic puzzles, and hands-on STEM architectures for ages 10–17.",
      topics: ["Scratch → Python", "Web fundamentals", "Robotics kits", "Team project sprints"],
    },
    {
      title: "Adult Tech Literacy",
      description: "Career-switcher friendly tracks covering modern software stacks and deployment workflows.",
      topics: ["JavaScript & React", "Database design", "API integration", "Portfolio building"],
    },
    {
      title: "Robotics & Hardware",
      description: "From breadboards to autonomous builds — sensors, microcontrollers, and IoT systems.",
      topics: ["Arduino / Raspberry Pi", "Sensor fusion", "Motor control", "Competition prep"],
    },
  ],

  bentoProjects: [
    {
      id: 1,
      title: "Currency Recognition System",
      description: "Real-time ML inference via Mobile Camerafor accessibility-first currency identification.",
      tags: ["Kotlin", "Python", "TensorFlow"],
      github: "https://github.com/morganbhone/kyatvisionpro.git",
      span: "lg:col-span-2 lg:row-span-2",
    },
    {
      id: 2,
      title: "WYNS Learning Platform",
      description: "Localized digital learning system for international high school curriculum delivery.",
      tags: ["React", "PHP", "MySQL"],
      github: "https://github.com/morganbhone/What-syournextstep.git",
      span: "lg:col-span-1",
    },
    {
      id: 3,
      title: "Food Fusion",
      description: "Food Fusion is a community based food sharing platform that allows you to share recipes and get recipes from other users.",
      tags: ["JavaScript", "PHP", "MySQL"],
      github: "https://github.com/morganbhone/FoodFusion.git",
      span: "lg:col-span-1",
    },
    {
      id: 4,
      title: "Fitness App",
      description: "Fitness App is a fitness tracking app that allows you to track your fitness activities and goals.",
      tags: ["Kotlin", "PHP", "MySQL"],
      github: "https://github.com/morganbhone/Flame-Fitness-App.git",
      span: "lg:col-span-2",
    },
  ],

  timeline: [
    {
      year: "2026",
      title: "Lead Developer & Founder",
      org: "StudyRightNow",
      description: "Designed and deployed a comprehensive computing curriculum. Led a cross-functional team of 8–10 to deliver educational tech solutions at scale.",
    },
    {
      year: "2025",
      title: "Educational Content Creator",
      org: "Independent",
      description: "Scaled digital reach through premium GED prep content and ICT tutorials, building a community of 2,500+ learners across platforms.",
    },
    {
      year: "2024",
      title: "Full-Stack Engineer",
      org: "Freelance & Contract",
      description: "Shipped ML-powered web applications and e-learning platforms for clients in accessibility tech and international education.",
    },
    {
      year: "2023",
      title: "Computing Excellence",
      org: "Academic",
      description: "Achieved top-tier global computing rankings while developing a passion for teaching complex technical concepts with clarity.",
    },
  ],

  credentials: [
    { label: "Global Computing Ranking", value: "Top 1% Worldwide" },
    { label: "GED Prep Success Rate", value: "94% First-Attempt Pass" },
    { label: "Content Reach", value: "2,500+ Active Learners" },
    { label: "Team Leadership", value: "8–10 Member Cross-Functional Teams" },
  ],

  gallery: [
    { id: 1, caption: "Live GED intensive session", placeholder: "GED Class" },
    { id: 2, caption: "Robotics lab build day", placeholder: "Robotics" },
    { id: 3, caption: "Tech conference speaking", placeholder: "Speaking" },
    { id: 4, caption: "Student success celebration", placeholder: "Success" },
    { id: 5, caption: "ML project demo day", placeholder: "Engineering" },
    { id: 6, caption: "Curriculum design workshop", placeholder: "Workshop" },
  ],

  contactOptions: [
    {
      value: "ged",
      label: "GED Classes",
      placeholder: "Which GED subjects are you preparing for, and when is your target exam date?",
      subLabel: "Tell us about your current level and timeline",
    },
    {
      value: "tech",
      label: "ICT & Robotics Training",
      placeholder: "Describe your experience level and whether you're interested in youth or adult programs.",
      subLabel: "Share your goals — coding, robotics, or both",
    },
    {
      value: "collab",
      label: "Software & Project Collaboration",
      placeholder: "Briefly describe your project scope, timeline, and tech stack preferences.",
      subLabel: "What are you building, and how can we help?",
    },
  ],

  navLinks: [
    { path: "/", label: "Home" },
    { path: "/ged", label: "GED Prep" },
    { path: "/tech", label: "ICT & Robotics" },
    { path: "/about", label: "About Me" },
  ],
};
