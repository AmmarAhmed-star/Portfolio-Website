// Ammar Ahmed Portfolio - Simple Working Version
// Jarvis aur Mentor - REMOVE hai, sirf 6 Real Projects

var defaultProjects = [
  {
    title: "LOOP AI",
    tag: "Web App | Internship Project",
    desc: "AI-based learning web app. Login, Courses, Leaderboard, Certificate System, Dashboard. Built during Zidio Internship.",
    【entity-github¦canonical_name=GitHub】: "https://github.com/AmmarAhmed-star",
    demo: "https://agent-6b2f74c30edb369--zidio-loop-projects-ammar.netlify.app/",
    demo2: "https://zidio-loop-project.vercel.app/"
  },
  {
    title: "My City Business Finder App",
    tag: "Web App",
    desc: "Local business directory. Search shops, filter by category, Call, 【entity-WhatsApp¦canonical_name=WhatsApp】, Map. Mobile responsive.",
    【entity-github¦canonical_name=GitHub】: "https://github.com/AmmarAhmed-star/My-City-Business-Finder-App",
    demo: "https://my-city-business-finder-app-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/My-City-Business-Finder-App/"
  },
  {
    title: "DSA Visualizer",
    tag: "Web App",
    desc: "Interactive DSA learning tool. Bubble, Selection, Insertion, Merge, Quick Sort, Searching, Stack & Queue.",
    【entity-github¦canonical_name=GitHub】: "https://github.com/AmmarAhmed-star/DSA---Visualizer",
    demo: "https://dsa-visualizer-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/DSA---Visualizer/"
  },
  {
    title: "Expense Tracker",
    tag: "Web App",
    desc: "Personal finance app. Add Income / Expense, category, daily & monthly summary, total balance, history.",
    【entity-github¦canonical_name=GitHub】: "https://github.com/AmmarAhmed-star/Android-Expense-Tracker",
    demo: "https://android-expense-tracker-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/Android-Expense-Tracker/"
  },
  {
    title: "CycleCare - PCOS Management Application",
    tag: "Web App",
    desc: "Health tracking app for cycle and PCOS tracking. Reminders, health info, simple responsive UI.",
    【entity-github¦canonical_name=GitHub】: "https://github.com/AmmarAhmed-star/PCOS---Management---Application",
    demo: "https://pcos-management-application-ammar.netlify.app/",
    demo2: "https://ammarahmed-star.github.io/PCOS---Management---Application/"
  },
  {
    title: "Portfolio Website",
    tag: "Website",
    desc: "Responsive portfolio showcasing all projects, skills, internship and contact. Deployed on Vercel + Netlify + 【entity-GitHub¦canonical_name=GitHub】 Pages.",
    【entity-github¦canonical_name=GitHub】: "https://github.com/AmmarAhmed-star/Portfolio-Website",
    demo: "https://ammar-ahmed-portfolio-website-nmm9.vercel.app/",
    demo2: "https://ammar-ahmed-portfolio-websit.netlify.app/"
  }
];

function getAddedProjects() {
  try {
    var data = localStorage.getItem("addedProjects");
    if (!data) return [];
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function renderProjects() {
  var list = document.getElementById("projectList");
  if (!list) {
    console.log("projectList nahi mila");
    return;
  }
  var added = getAddedProjects();
  var all = defaultProjects.concat(added);
  list.innerHTML = "";
  for (var i = 0; i < all.length; i++) {
    var p = all[i];
    var card = document.createElement("div");
    card.className = "card";
    card.style.display = "block";
    card.style.visibility = "visible";

    var tag = document.createElement("span");
    tag.textContent = p.tag;
    tag.style.background = "#0F766E";
    tag.style.color = "#fff";
    tag.style.padding = "4px 10px";
    tag.style.borderRadius = "20px";
    tag.style.fontSize = "12px";
    card.appendChild(tag);

    var h3 = document.createElement("h3");
    h3.textContent = p.title;
    card.appendChild(h3);

    var desc = document.createElement("p");
    desc.textContent = p.desc;
    desc.style.fontSize = "14px";
    card.appendChild(desc);

    var btnWrap = document.createElement("div");
    btnWrap.style.display = "flex";
    btnWrap.style.flexWrap = "wrap";
    btnWrap.style.gap = "8px";
    btnWrap.style.marginTop = "10px";

    if (p.demo) {
      var a1 = document.createElement("a");
      a1.href = p.demo;
      a1.target = "_blank";
      a1.textContent = "Live Demo - Netlify";
      a1.className = "btn-teal";
      btnWrap.appendChild(a1);
    }
    if (p.demo2) {
      var a2 = document.createElement("a");
      a2.href = p.demo2;
      a2.target = "_blank";
      a2.textContent = "Live Demo - Vercel / 【entity-GitHub¦canonical_name=GitHub】";
      a2.className = "btn-purple";
      btnWrap.appendChild(a2);
    }
    if (p.【entity-github¦canonical_name=GitHub】) {
      var a3 = document.createElement("a");
      a3.href = p.【entity-github¦canonical_name=GitHub】;
      a3.target = "_blank";
      a3.textContent = "【entity-GitHub¦canonical_name=GitHub】";
      a3.className = "btn-orange";
      btnWrap.appendChild(a3);
    }

    // Sirf added project me Delete button dikhega
    if (i >= defaultProjects.length) {
      var delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.className = "btn-purple";
      (function (index) {
        delBtn.onclick = function () { deleteProject(index); };
      })(i - defaultProjects.length);
      btnWrap.appendChild(delBtn);
    }

    card.appendChild(btnWrap);
    list.appendChild(card);
  }
  console.log("Projects show ho gaye: " + all.length);
}

function addProject(e) {
  e.preventDefault();
  var title = document.getElementById("pTitle").value.trim();
  var tag = document.getElementById("pTag").value.trim();
  var desc = document.getElementById("pDesc").value.trim();
  var 【entity-github¦canonical_name=GitHub】 = document.getElementById("pGithub").value.trim();
  var demo = document.getElementById("pDemo").value.trim();
  if (!title || !tag || !desc) return;
  var added = getAddedProjects();
  added.push({ title: title, tag: tag, desc: desc, 【entity-github¦canonical_name=GitHub】: 【entity-github¦canonical_name=GitHub】, demo: demo, demo2: "" });
  localStorage.setItem("addedProjects", JSON.stringify(added));
  document.getElementById("addForm").reset();
  renderProjects();
  alert("Project added successfully!");
}

function deleteProject(index) {
  var ok = confirm("Aap is project ko delete karna chahte hain?");
  if (!ok) return;
  var pass = prompt("Delete karne ke liye password daaliye:");
  if (!pass) return;
  var added = getAddedProjects();
  added.splice(index, 1);
  localStorage.setItem("addedProjects", JSON.stringify(added));
  renderProjects();
}

function openHire() {
  var m = document.getElementById("hireModal");
  if (m) m.style.display = "flex";
}
function closeHire() {
  var m = document.getElementById("hireModal");
  if (m) m.style.display = "none";
}
function openBanner() {
  var m = document.getElementById("bannerModal");
  if (m) m.style.display = "flex";
}
function closeBanner() {
  var m = document.getElementById("bannerModal");
  if (m) m.style.display = "none";
}

function submitHire(e) {
  e.preventDefault();
  var name = document.getElementById("hName").value.trim();
  var phone = document.getElementById("hPhone").value.trim();
  var email = document.getElementById("hEmail").value.trim();
  var type = document.getElementById("hType").value;
  var budget = document.getElementById("hBudget").value;
  var msg = document.getElementById("hMsg").value.trim();
  var text = "Hi Ammar, I want to start a project.\nName: " + name + "\nPhone: " + phone + "\nEmail: " + email + "\nType: " + type + "\nBudget: " + budget + "\nMessage: " + msg;
  window.open("https://wa.me/919403803683?text=" + encodeURIComponent(text), "_blank");
  closeHire();
}

// Page load hote hi projects dikhao - 2 tarike se, taaki miss na ho
window.addEventListener("load", renderProjects);
document.addEventListener("DOMContentLoaded", renderProjects);
setTimeout(renderProjects, 500);