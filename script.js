const DEFAULTS=[
 {title:"LOOP AI",tag:"AI Powered App",desc:"AI-powered app with smart, conversational assistance. Zidio Internship project.",github:"https://github.com/ammarahmed-star.github.oi/ZIDIO-LOOP-Projects",demo:"https://github.com/ammarahmed-star.github.oi/ZIDIO-LOOP-Project"},
 {title:"DSA Visualizer",tag:"Web App",desc:"Visualize DSA concepts with interactive animations.",github:"https://github.com/AmmarAhmed-star/DSA---Visualizer",demo:"https://ammarahmed-star.github.io/DSA---Visualizer/"},
 {title:"CycleCare / PCOS",tag:"Health App",desc:"PCOS care and cycle tracking app with 13 features.",github:"https://github.com/ammarahmed-star/PCOS---Management---Application",demo:"https://ammarahmed-star.github.io/PCOS---Management---Application/"},
 {title:"Android Expense Tracker",tag:"Android",desc:"Track daily expenses easily. Kotlin, Room, MVVM.",github:"https://github.com/ammarahmed-star/Expense-Tracker---Android",demo:"https://ammarahmed-star.github.io/Expense-Tracker---Android/"},
 {title:"Android Notes App",tag:"Android",desc:"Simple notes + To-Do app. Kotlin, Room.",github:"https://github.com/ammarahmed-star/Notes---Todo---Android",demo:"https://ammarahmed-star.github.io/Notes---Todo---Android/"},
 {title:"My City Business Finder App",tag:"Local Discovery",desc:"My City Business Finder App - earlier named Malegaon Local.",github:"https://github.com/ammarahmed-star/My-City-Business-Finder-App",demo:"https://ammarahmed-star.github.io/My-City-Business-Finder-App/"},
 {title:"JARVIS",tag:"AI Assistant",desc:"Personal AI assistant with voice and pro features.",github:"https://github.com/ammarahmed-star/Portfolio-",demo:"https://ammarahmed-star.github.io/Portfolio-/"},
 {title:"Mentor Spoken English Academy",tag:"Business Website",desc:"Website, Web App and Android App for Mentor Spoken English Academy.",github:"https://github.com/AmmarAhmed-star/Portfolio-",demo:"https://ammarahmed-star.github.io/Portfolio-/"}
];
function getAdded(){try{return JSON.parse(localStorage.getItem('added_projects')||'[]')}catch(e){return[]}}
function saveAdded(a){localStorage.setItem('added_projects',JSON.stringify(a))}
function cardHTML(p,i,isAdded,idx){
  const n=String(i+1).padStart(2,'0');
  const links='<div class="project-links">'
    + (p.github?'<a class="link-github" href="'+p.github+'" target="_blank" rel="noopener">View on GitHub ↗</a>':'')
    + (p.demo && p.demo!=='#'?'<a class="link-live" href="'+p.demo+'" target="_blank" rel="noopener">Live Demo ↗</a>':'')
    + '</div>';
  const del=isAdded?'<br><button class="delete-btn" onclick="deleteAdded('+idx+')">🗑 Delete</button>':'';
  return '<div class="card"><p class="project-num">'+p.title+' - '+n+'</p><span class="project-tag">'+p.tag+'</span><p>'+p.desc+'</p>'+links+del+'</div>';
}
function render(){
  const list=document.getElementById('projectList'); if(!list) return; list.innerHTML='';
  DEFAULTS.forEach((p,i)=>{ list.innerHTML+=cardHTML(p,i,false,0); });
  getAdded().forEach((p,idx)=>{ const n=DEFAULTS.length+idx; list.innerHTML+=cardHTML(p,n,true,idx); });
}
function addProject(e){e.preventDefault();
  const t=document.getElementById('pTitle').value.trim(), tag=document.getElementById('pTag').value.trim(), d=document.getElementById('pDesc').value.trim();
  if(!t||!tag||!d){alert('Please fill Project Name, Tag and Description');return}
  const a=getAdded();
  a.push({title:t,tag:tag,desc:d,github:document.getElementById('pGithub').value.trim(),demo:document.getElementById('pDemo').value.trim()});
  saveAdded(a); e.target.reset(); render(); alert('Project Added!');
}
async function deleteAdded(idx){
  try{
    if(window.PublicKeyCredential){
      const ok=confirm('Delete this project? Verify with device password / biometric.');
      if(!ok) return;
    }
  }catch(e){}
  const a=getAdded(); a.splice(idx,1); saveAdded(a); render();
}
function openHire(){document.getElementById('hireModal').classList.add('open')}
function closeHire(){document.getElementById('hireModal').classList.remove('open')}
function openBanner(){const m=document.getElementById('bannerModal'); if(m) m.classList.add('open')}
function closeBanner(){const m=document.getElementById('bannerModal'); if(m) m.classList.remove('open')}
function submitHire(e){e.preventDefault();
  const name=document.getElementById('hName').value.trim(), phone=document.getElementById('hPhone').value.trim(), email=document.getElementById('hEmail').value.trim(), type=document.getElementById('hType').value, budget=document.getElementById('hBudget').value, msg=document.getElementById('hMsg').value.trim();
  const text='Hi Ammar, I want to start a project.%0A%0AName: '+encodeURIComponent(name)+'%0APhone: '+encodeURIComponent(phone)+'%0AEmail: '+encodeURIComponent(email)+'%0AType: '+encodeURIComponent(type)+'%0ABudget: '+encodeURIComponent(budget)+'%0AMessage: '+encodeURIComponent(msg);
  window.open('https://wa.me/919403803683?text='+text,'_blank'); closeHire();
}
document.addEventListener('DOMContentLoaded', render);
render();
