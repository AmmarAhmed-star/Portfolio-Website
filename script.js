function getAddedProjects(){
  try{
    var d = localStorage.getItem("addedProjects");
    if(!d) return [];
    return JSON.parse(d);
  }catch(e){ return []; }
}

function saveAddedProjects(a){
  localStorage.setItem("addedProjects", JSON.stringify(a));
}

function renderAddedProjects(){
  var list = document.getElementById("addedProjectList");
  if(!list) return;
  var arr = getAddedProjects();
  list.innerHTML = "";
  for(var i=0; i<arr.length; i++){
    var p = arr[i];
    var c = document.createElement("div");
    c.className = "card";
    c.innerHTML = "<span style='background:#0F766E;color:#fff;padding:4px 10px;border-radius:20px;font-size:12px;'>"+p.tag+"</span><h3>"+p.title+"</h3><p style='font-size:14px;'>"+p.desc+"</p>";

    var w = document.createElement("div");
    w.style.display = "flex";
    w.style.flexWrap = "wrap";
    w.style.gap = "8px";
    w.style.marginTop = "10px";

    // Sirf Netlify + GitHub - Vercel yahan nahi hai
    if(p.netlify){
      var a = document.createElement("a");
      a.href = p.netlify;
      a.target = "_blank";
      a.textContent = "Live Demo - Netlify";
      a.className = "btn-teal";
      w.appendChild(a);
    }

    if(p.github){
      var a3 = document.createElement("a");
      a3.href = p.github;
      a3.target = "_blank";
      a3.textContent = "GitHub";
      a3.className = "btn-orange";
      w.appendChild(a3);
    }

    var del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "btn-purple";
    (function(idx){
      del.onclick = function(){ deleteProject(idx); }
    })(i);
    w.appendChild(del);
    c.appendChild(w);
    list.appendChild(c);
  }
}

function addProject(e){
  e.preventDefault();
  var t = document.getElementById("pTitle").value.trim();
  var tag = document.getElementById("pTag").value.trim();
  var d = document.getElementById("pDesc").value.trim();
  var n = document.getElementById("pNetlify").value.trim();
  var g = document.getElementById("pGithub").value.trim();
  if(!t || !tag || !d) return;
  var arr = getAddedProjects();
  arr.push({title:t, tag:tag, desc:d, netlify:n, github:g});
  saveAddedProjects(arr);
  document.getElementById("addForm").reset();
  renderAddedProjects();
  alert("Project added successfully!");
}

function deleteProject(idx){
  if(!confirm("Do you want to delete this project?")) return;
  var pw = prompt("Enter password to delete this project:");
  if(!pw) return;
  var arr = getAddedProjects();
  arr.splice(idx,1);
  saveAddedProjects(arr);
  renderAddedProjects();
}

function openHire(){
  document.getElementById("hireModal").style.display = "flex";
}
function closeHire(){
  document.getElementById("hireModal").style.display = "none";
}
function openBanner(){
  document.getElementById("bannerModal").style.display = "flex";
}
function closeBanner(){
  document.getElementById("bannerModal").style.display = "none";
}

function submitHire(e){
  e.preventDefault();
  var n = document.getElementById("hName").value.trim();
  var ph = document.getElementById("hPhone").value.trim();
  var em = document.getElementById("hEmail").value.trim();
  var ty = document.getElementById("hType").value;
  var bu = document.getElementById("hBudget").value;
  var ms = document.getElementById("hMsg").value.trim();
  var txt = "Hi Ammar, I want to start a project.\nName: "+n+"\nPhone: "+ph+"\nEmail: "+em+"\nType: "+ty+"\nBudget: "+bu+"\nMessage: "+ms;
  window.open("https://wa.me/919403803683?text="+encodeURIComponent(txt), "_blank");
  closeHire();
}

window.addEventListener("load", renderAddedProjects);
document.addEventListener("DOMContentLoaded", renderAddedProjects);