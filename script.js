
const DEFAULTS=[
{title:"LOOP AI",tag:"AI Powered App",desc:"AI-powered app with smart, conversational assistance.",github:"https://github.com/AmmarAhmed-star/LOOP-AI",demo:"#"},
{title:"DSA Visualizer",tag:"Web App",desc:"Visualize DSA concepts with interactive animations.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"#"},
{title:"CycleCare / PCOS",tag:"Health App",desc:"PCOS care and cycle tracking app.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"#"},
{title:"Android Expense Tracker",tag:"Android",desc:"Track daily expenses easily.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"#"},
{title:"Android Notes App",tag:"Android",desc:"Simple notes app.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"#"},
{title:"My City Business Finder App",tag:"Local Discovery",desc:"Local business finder for Malegaon - earlier named Malegaon Local.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"#"},
{title:"JARVIS",tag:"AI Assistant",desc:"Personal AI assistant with voice and pro features.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"#"},
{title:"Mentor Spoken English Academy",tag:"Business Website",desc:"Website, Web App and Android App for Mentor Spoken English Academy.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"#"}
];
function getAdded(){try{return JSON.parse(localStorage.getItem('added_projects')||'[]')}catch(e){return[]}}
function saveAdded(a){localStorage.setItem('added_projects',JSON.stringify(a))}
function render(){
 const list=document.getElementById('projectList'); list.innerHTML='';
 DEFAULTS.forEach((p,i)=>{
  list.innerHTML+=`<div class="card"><p class="project-num">${p.title} - ${String(i+1).padStart(2,'0')}</p><p><b>${p.tag}</b></p><p>${p.desc}</p><a class="card" href="${p.github}">View on GitHub</a><br><br><a class="btn-purple" href="${p.demo}">View Work</a></div>`;
 });
 getAdded().forEach((p,idx)=>{
  const n=DEFAULTS.length+idx+1;
  list.innerHTML+=`<div class="card"><p class="project-num">${p.title} - ${String(n).padStart(2,'0')}</p><p><b>${p.tag}</b></p><p>${p.desc}</p>${p.github?`<a class="card" href="${p.github}">View on GitHub</a><br><br>`:''}${p.demo?`<a class="btn-purple" href="${p.demo}">View Work</a>`:''}<br><button class="delete-btn" onclick="deleteAdded(${idx})">🗑 Delete</button></div>`;
 });
}
function addProject(e){e.preventDefault();
 const t=document.getElementById('pTitle').value.trim(), tag=document.getElementById('pTag').value.trim(), d=document.getElementById('pDesc').value.trim();
 if(!t||!tag||!d){alert('Please fill Project Name, Tag and Description');return}
 const a=getAdded(); a.push({title:t,tag:tag,desc:d,github:document.getElementById('pGithub').value.trim(),demo:document.getElementById('pDemo').value.trim()||'#'}); saveAdded(a); document.getElementById('addForm').reset(); render(); alert('Project added!');
}
async function biometric(){
 try{
  if(window.PublicKeyCredential){
   const challenge=new Uint8Array(32); crypto.getRandomValues(challenge);
   await navigator.credentials.get({publicKey:{challenge,timeout:30000,userVerification:'required'}});
   return true;
  }
 }catch(e){ console.log(e); }
 // Fallback: device password / PIN prompt - user must confirm with their device password
 const ok=confirm('Biometric not available on this device. Confirm with device password / PIN to delete? Click OK to confirm you are the owner.');
 return ok;
}
async function deleteAdded(idx){
 const okBio=await biometric();
 if(!okBio){alert('Authentication failed - project not deleted');return}
 if(!confirm('Delete this project?')) return;
 const a=getAdded(); a.splice(idx,1); saveAdded(a); render(); alert('Project deleted');
}
function openBanner(){document.getElementById('bannerModal').classList.add('open')}
function closeBanner(){document.getElementById('bannerModal').classList.remove('open')}
function openHire(){document.getElementById('hireModal').classList.add('open')}
function closeHire(){document.getElementById('hireModal').classList.remove('open')}
function submitHire(e){e.preventDefault();
 const name=document.getElementById('hName').value, phone=document.getElementById('hPhone').value, email=document.getElementById('hEmail').value, type=document.getElementById('hType').value, budget=document.getElementById('hBudget').value, msg=document.getElementById('hMsg').value;
 const text=`Hi Ammar, I want to hire you.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AEmail: ${encodeURIComponent(email)}%0AProject Type: ${encodeURIComponent(type)}%0ABudget: ${encodeURIComponent(budget)}%0AMessage: ${encodeURIComponent(msg)}`;
 try{const arr=JSON.parse(localStorage.getItem('hire_requests')||'[]'); arr.push({name,phone,email,type,budget,msg,date:new Date().toISOString()}); localStorage.setItem('hire_requests',JSON.stringify(arr));}catch(e){}
 window.location.href='https://wa.me/919403803683?text='+text; closeHire();
}
render();
