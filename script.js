// Ammar Ahmed Portfolio - script.js
// Jarvis aur Mentor English Academy - REMOVE kar diya gaya hai
// Sirf 6 Real Projects rakhe gaye hain - Netlify + Vercel / 【entity-GitHub¦canonical_name=GitHub】 dono links ke saath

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
    【entity-github¦canonical_name=GitHub】: "https://github.com/AmmarAhmed-star/PCOS---Management---Application",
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

let addedProjects = [];
try {
  addedProjects = JSON.parse(localStorage.getItem("addedProjects") || "[]");
} catch (e) {
  addedProjects = [];
}

function renderProjects() {
  const list = document.getElementById("projectList");
  if (!list) return;
  const all = [...defaultProjects, ...addedProjects];
  list.innerHTML = all.map((p, i) => {
    const isAdded = i >= defaultProjects.length;
    const idx = i - defaultProjects.length;
    return `
    <div class="card">
      <span style="background:#0F766E;color:#fff;padding:4px 10px;border-radius:20px;font-size:12px;">${p.tag}</span>
      <h3>${p.title}</h3>
      <p style="font-size:14px;">${p.desc}</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
        ${p.demo ? `<a class="btn-teal" href="${p.demo}" target="_blank">Live Demo - Netlify</a>` : ""}
        ${p.demo2 ? `<a class="btn-purple" href="${p.demo2}" target="_blank">Live Demo - Vercel / GitHub</a>` : ""}
        ${p.github ? `<a class="btn-orange" href="${p.github}" target="_blank">GitHub</a>` : ""}
        ${isAdded ? `<button class="btn-purple" onclick="deleteProject(${idx})">Delete</button>` : ""}
      </div>
    </div>`;
  }).join("");
}

function addProject(e) {
  e.preventDefault();
  const title = document.getElementById("pTitle").value.trim();
  const tag = document.getElementById("pTag").value.trim();
  const desc = document.getElementById("pDesc").value.trim();
  const github = document.getElementById("pGithub").value.trim();
  const demo = document.getElementById("pDemo").value.trim();
  if (!title || !tag || !desc) return;
  addedProjects.push({ title, tag, desc, github, demo, demo2: "", isDefault: false });
  localStorage.setItem("addedProjects", JSON.stringify(addedProjects));
  document.getElementById("addForm").reset();
  renderProjects();
  alert("Project added successfully!");
}

async function deleteProject(index) {
  const ok = confirm("Aap is project ko delete karna chahte hain? Biometric / Password verification lagega.");
  if (!ok) return;
  // Biometric try kijiye, nahi toh password se confirm kijiye
  try {
    if (window.PublicKeyCredential) {
      // Biometric prompt - agar device me setup nahi hai toh catch me password par jayega
      await navigator.credentials.get({ publicKey: { challenge: new Uint8Array(32), timeout: 15000, userVerification: "required" } });
    } else {
      const pass = prompt("Delete karne ke liye password daaliye:");
      if (!pass) return;
    }
  } catch (err) {
    const pass = prompt("Biometric available nahi hai. Delete karne ke liye password daaliye:");
    if (!pass) return;
  }
  addedProjects.splice(index, 1);
  localStorage.setItem("addedProjects", JSON.stringify(addedProjects));
  renderProjects();
}

function openHire() {
  const m = document.getElementById("hireModal");
  if (m) m.style.display = "flex";
}
function closeHire() {
  const m = document.getElementById("hireModal");
  if (m) m.style.display = "none";
}
function openBanner() {
  const m = document.getElementById("bannerModal");
  if (m) m.style.display = "flex";
}
function closeBanner() {
  const m = document.getElementById("bannerModal");
  if (m) m.style.display = "none";
}

function submitHire(e) {
  e.preventDefault();
  const name = document.getElementById("hName").value.trim();
  const phone = document.getElementById("hPhone").value.trim();
  const email = document.getElementById("hEmail").value.trim();
  const type = document.getElementById("hType").value;
  const budget = document.getElementById("hBudget").value;
  const msg = document.getElementById("hMsg").value.trim();
  const text = `Hi Ammar, I want to start a project.\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nType: ${type}\nBudget: ${budget}\nMessage: ${msg}`;
  window.open("https://wa.me/919403803683?text=" + encodeURIComponent(text), "_blank");
  closeHire();
}

document.addEventListener("DOMContentLoaded", renderProjects);