// Default Projects - Only Real Projects
// Jarvis aur Mentor English Academy is list me nahi hai - remove kar diya gaya hai

const defaultProjects = [
  {
    title: "LOOP AI",
    tag: "Web App | Internship Project",
    desc: "AI-based learning web app. Login, Courses, Leaderboard, Certificate System, Dashboard. Built during Zidio Internship.",
    github: "https://github.com/AmmarAhmed-star",
    demo: "https://agent-6b2f74c30edb369--zidio-loop-projects-ammar.netlify.app/",
    demo2: "https://zidio-loop-project.vercel.app/",
    isDefault: true
  },
  {
    title: "My City Business Finder App",
    tag: "Web App",
    desc: "Local business directory. Search shops, filter by category, Call, WhatsApp, Map. Mobile responsive.",
    github: "https://github.com/AmmarAhmed-star/My-City-Business-Finder-App",
    demo: "https://my-city-business-finder-app-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/My-City-Business-Finder-App/",
    isDefault: true
  },
  {
    title: "DSA Visualizer",
    tag: "Web App",
    desc: "Interactive DSA learning tool. Bubble, Selection, Insertion, Merge, Quick Sort, Searching, Stack & Queue with speed control.",
    github: "https://github.com/AmmarAhmed-star/DSA---Visualizer",
    demo: "https://dsa-visualizer-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/DSA---Visualizer/",
    isDefault: true
  },
  {
    title: "Expense Tracker",
    tag: "Web App",
    desc: "Personal finance app. Add Income / Expense, category, daily & monthly summary, total balance, history, edit / delete.",
    github: "https://github.com/AmmarAhmed-star/Android-Expense-Tracker",
    demo: "https://android-expense-tracker-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/Android-Expense-Tracker/",
    isDefault: true
  },
  {
    title: "CycleCare - PCOS Management Application",
    tag: "Web App",
    desc: "Health tracking app for cycle and PCOS tracking. Reminders, health info, simple responsive UI.",
    github: "https://github.com/AmmarAhmed-star/PCOS---Management---Application",
    demo: "https://pcos-management-application-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/PCOS---Management---Application/",
    isDefault: true
  },
  {
    title: "Portfolio Website",
    tag: "Website",
    desc: "Responsive portfolio showcasing all projects, skills, internship and contact. Deployed on Vercel + Netlify + GitHub Pages.",
    github: "https://github.com/AmmarAhmed-star/Portfolio-Website",
    demo: "https://ammar-ahmed-portfolio-website-nmm9.vercel.app/",
    demo2: "https://ammar-ahmed-portfolio-websit.netlify.app/",
    isDefault: true
  }
];
// Project card ke andar button wala hissa
// Agar aapke purane script.js me sirf ek demo button hai, toh usko isse replace kijiye

`<a href="${p.demo}" target="_blank">Live Demo - Netlify</a>
<a href="${p.demo2}" target="_blank">Live Demo - Vercel / GitHub</a>
<a href="${p.github}" target="_blank">GitHub</a>`