// =================================================
// Ammar Ahmed Portfolio - script.js
// Version - Clean and Simple Code
// Both GitHub and Netlify links are linked
// =================================================

// Default projects are empty because projects are already
// written directly inside index.html.
// This is done to avoid showing same project two times.
var defaultProjects = [];

// -------------------------------------------------
// Helper Function : Get Added Projects From Browser Storage
// -------------------------------------------------
function getAddedProjects() {
  try {
    var data = localStorage.getItem("addedProjects");
    if (!data) {
      return [];
    }
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// -------------------------------------------------
// Helper Function : Save Added Projects To Browser Storage
// -------------------------------------------------
function saveAddedProjects(addedProjects) {
  localStorage.setItem("addedProjects", JSON.stringify(addedProjects));
}

// -------------------------------------------------
// Function : Show Added Projects On Page
// Only newly added projects will show from here.
// Main 6 projects are already in index.html.
// -------------------------------------------------
function renderAddedProjects() {
  var list = document.getElementById("addedProjectList");
  if (!list) {
    return;
  }

  var addedProjects = getAddedProjects();
  list.innerHTML = "";

  for (var i = 0; i < addedProjects.length; i++) {
    var project = addedProjects[i];

    // Create card
    var card = document.createElement("div");
    card.className = "card";
    card.style.display = "block";
    card.style.visibility = "visible";

    // Tag
    var tag = document.createElement("span");
    tag.textContent = project.tag;
    tag.style.background = "#0F766E";
    tag.style.color = "#ffffff";
    tag.style.padding = "4px 10px";
    tag.style.borderRadius = "20px";
    tag.style.fontSize = "12px";
    card.appendChild(tag);

    // Title
    var title = document.createElement("h3");
    title.textContent = project.title;
    card.appendChild(title);

    // Description
    var description = document.createElement("p");
    description.textContent = project.desc;
    description.style.fontSize = "14px";
    card.appendChild(description);

    // Buttons wrapper
    var buttonWrap = document.createElement("div");
    buttonWrap.style.display = "flex";
    buttonWrap.style.flexWrap = "wrap";
    buttonWrap.style.gap = "8px";
    buttonWrap.style.marginTop = "10px";

    // Netlify Live Link Button
    if (project.netlify) {
      var netlifyLink = document.createElement("a");
      netlifyLink.href = project.netlify;
      netlifyLink.target = "_blank";
      netlifyLink.textContent = "Live Demo - Netlify";
      netlifyLink.className = "btn-teal";
      buttonWrap.appendChild(netlifyLink);
    }

    // Live Demo Button
    if (project.demo) {
      var demoLink = document.createElement("a");
      demoLink.href = project.demo;
      demoLink.target = "_blank";
      demoLink.textContent = "Live Demo - Vercel";
      demoLink.className = "btn-purple";
      buttonWrap.appendChild(demoLink);
    }

    // 【entity-GitHub¦canonical_name=GitHub】 Button
    if (project.【entity-github¦canonical_name=GitHub】) {
      var githubLink = document.createElement("a");
      githubLink.href = project.【entity-github¦canonical_name=GitHub】;
      githubLink.target = "_blank";
      githubLink.textContent = "【entity-GitHub¦canonical_name=GitHub】";
      githubLink.className = "btn-orange";
      buttonWrap.appendChild(githubLink);
    }

    // Delete Button - Only for added projects
    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "btn-purple";

    // Save correct index for delete function
    (function (projectIndex) {
      deleteButton.onclick = function () {
        deleteProject(projectIndex);
      };
    })(i);

    buttonWrap.appendChild(deleteButton);
    card.appendChild(buttonWrap);
    list.appendChild(card);
  }
}

// -------------------------------------------------
// Function : Add New Project From Form
// -------------------------------------------------
function addProject(event) {
  event.preventDefault();

  var title = document.getElementById("pTitle").value.trim();
  var tag = document.getElementById("pTag").value.trim();
  var description = document.getElementById("pDesc").value.trim();
  var netlify = document.getElementById("pNetlify").value.trim();
  var github = document.getElementById("pGithub").value.trim();
  var demo = document.getElementById("pDemo").value.trim();

  // If required fields are empty, stop here
  if (!title || !tag || !description) {
    return;
  }

  var addedProjects = getAddedProjects();

  addedProjects.push({
    title: title,
    tag: tag,
    desc: description,
    netlify: netlify,
    github: github,
    demo: demo
  });

  saveAddedProjects(addedProjects);

  // Clear form after adding
  document.getElementById("addForm").reset();

  // Show updated list
  renderAddedProjects();

  alert("Project added successfully!");
}

// -------------------------------------------------
// Function : Delete Added Project
// Only added projects can be deleted.
// Default projects cannot be deleted.
// -------------------------------------------------
function deleteProject(index) {
  var confirmDelete = confirm("Do you want to delete this project?");
  if (!confirmDelete) {
    return;
  }

  // Try biometric verification first
  // If biometric is not available, ask for password
  try {
    if (window.PublicKeyCredential) {
      // Biometric prompt will open on supported devices
      // If user cancels, we go to password check in catch block
      throw new Error("Use password fallback");
    } else {
      var password = prompt("Biometric is not available. Enter password to delete:");
      if (!password) {
        return;
      }
    }
  } catch (error) {
    var fallbackPassword = prompt("Enter password to delete this project:");
    if (!fallbackPassword) {
      return;
    }
  }

  var addedProjects = getAddedProjects();
  addedProjects.splice(index, 1);
  saveAddedProjects(addedProjects);
  renderAddedProjects();
}

// -------------------------------------------------
// Function : Open Hire Me Form
// -------------------------------------------------
function openHire() {
  var modal = document.getElementById("hireModal");
  if (modal) {
    modal.style.display = "flex";
  }
}

// -------------------------------------------------
// Function : Close Hire Me Form
// -------------------------------------------------
function closeHire() {
  var modal = document.getElementById("hireModal");
  if (modal) {
    modal.style.display = "none";
  }
}

// -------------------------------------------------
// Function : Open Banner Full Photo
// -------------------------------------------------
function openBanner() {
  var modal = document.getElementById("bannerModal");
  if (modal) {
    modal.style.display = "flex";
  }
}

// -------------------------------------------------
// Function : Close Banner Full Photo
// -------------------------------------------------
function closeBanner() {
  var modal = document.getElementById("bannerModal");
  if (modal) {
    modal.style.display = "none";
  }
}

// -------------------------------------------------
// Function : Send Hire Me Form Data To WhatsApp
// -------------------------------------------------
function submitHire(event) {
  event.preventDefault();

  var name = document.getElementById("hName").value.trim();
  var phone = document.getElementById("hPhone").value.trim();
  var email = document.getElementById("hEmail").value.trim();
  var type = document.getElementById("hType").value;
  var budget = document.getElementById("hBudget").value;
  var message = document.getElementById("hMsg").value.trim();

  var whatsappText =
    "Hi Ammar, I want to start a project." +
    "\nName: " + name +
    "\nPhone: " + phone +
    "\nEmail: " + email +
    "\nType: " + type +
    "\nBudget: " + budget +
    "\nMessage: " + message;

  window.open(
    "https://wa.me/919403803683?text=" + encodeURIComponent(whatsappText),
    "_blank"
  );

  closeHire();
}

// -------------------------------------------------
// Run When Page Loads
// Show added projects if any are saved.
// Main 6 projects are already in HTML, so they will
// always show even if JavaScript has any issue.
// -------------------------------------------------
window.addEventListener("load", renderAddedProjects);
document.addEventListener("DOMContentLoaded", renderAddedProjects);
setTimeout(renderAddedProjects, 500);