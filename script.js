// =================================================
// Ammar Ahmed Portfolio - script.js
// Humanized Version - Clean and Simple Code
// No Emojis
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

    // Live Demo Button
    if (project.demo) {
      var demoLink = document.createElement("a");
      demoLink.href = project.demo;
      demoLink.target = "_blank";
      demoLink.textContent = "Live Demo";
      demoLink.className = "btn-teal";
      buttonWrap.appendChild(demoLink);
    }

    // GitHub Button
    if (project.github) {
      var githubLink = document.createElement("a");
      githubLink.href = project.github;
      githubLink.target = "_blank";
      githubLink.textContent = "GitHub";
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
    github: github,
    demo: demo
  });

  saveAddedProjects(addedProjects);

  // Clear form after adding
  document.getElementById("addForm").reset();

  // Show updated