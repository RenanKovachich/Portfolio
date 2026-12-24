'use strict';
const EN = {
  "skip":"Skip to content","nav":"Main navigation","nav.about":"About","nav.experience":"Experience","nav.skills":"Skills","nav.projects":"Projects","nav.contact":"Contact",
  "location":"São Paulo, Brazil · Open to remote opportunities",
  "hero.role":"Business automation, systems integration & data.",
  "hero.intro":"I turn business challenges into solutions using Python, SQL, and APIs. At CCEE, I combine technology and business knowledge to simplify operations and deliver measurable results.",
  "download":"Download résumé","contact.me":"Get in touch","current.role.label":"Current role","current.role":"Junior Analyst at CCEE","current.study":"Postgraduate studies in Tech Management · FIAP",
  "metric.tickets.value":"9,000+","metric.tickets":"service tickets processed","metric.hours":"hours of work saved*","metric.note":"*Estimated time savings from automations developed at CCEE.",
  "experience.title":"Professional experience","experience.subtitle":"From digital learning operations to process automation in the electricity market.",
  "exp.1.date":"Nov 2024 – Present","exp.1.role":"Junior Market Participant and Contracts Analyst","ccee.name":"Brazilian Electricity Trading Chamber",
  "exp.1.description":"Developing automation and systems integrations to streamline workflows, validate data, support contract management, and monitor regulatory deadlines.",
  "exp.1.impact1":"Over 9,000 service tickets processed with the support of automated solutions.","exp.1.impact2":"An estimated 300 hours of work saved, with fewer operational errors.",
  "exp.2.date":"May 2024 – Nov 2024","exp.2.role":"Intern — Market Participant and Contracts Administration","exp.2.description":"Automated routine tasks with Python and SQL, analyzed data, and built reports and dashboards for process monitoring.",
  "exp.3.date":"Apr 2023 – Apr 2024","exp.3.role":"Apprentice — Digital Learning Operations","exp.3.description":"Supported e-learning operations, created digital content, and maintained web-based resources.",
  "education.title":"Education","edu.1.title":"Postgraduate Program in Tech Management","edu.1.date":"Mar 2026 – Feb 2027 (expected)","edu.2.title":"Bachelor’s Degree in Computer Science","edu.2.date":"Jan 2022 – Dec 2025","edu.3.type":"Certification · FIAP",
  "languages":"Languages","portuguese":"Portuguese","native":"Native","english":"English","malta":"English language exchange program in Malta, with international and multicultural experience.",
  "skills.title":"Technical skills","skills.subtitle":"Technologies applied to building solutions for real business challenges.",
  "skill.automation":"Automation & integration","skill.automation.desc":"Automated workflows, platform integrations, and reduced manual effort.",
  "skill.data":"Data & Business Intelligence","skill.data.desc":"Querying, validating, visualizing, and analyzing operational data.",
  "skill.business":"Business systems & operations","skill.business.desc":"Process improvement and operational support in a regulated enterprise environment.",
  "skill.validation":"Data validation","skill.process":"Process improvement","skill.contracts":"Contract management",
  "projects.title":"Personal projects","projects.subtitle":"A selection of public projects documenting my growth in programming and web development.","projects.github":"View GitHub",
  "filters":"Filter projects","filters.all":"All","projects.view":"View project","projects.code":"View code",
  "project.dashboard.title":"Admin dashboard","project.dashboard.desc":"Responsive interface for visualizing and organizing information.","project.dashboard.alt":"Preview of the admin dashboard",
  "project.beecrowd.category":"Python · Algorithms","project.beecrowd.desc":"Solutions to logic and programming challenges using Python.","project.beecrowd.alt":"Preview of Beecrowd exercises",
  "project.sus.title":"Sustainability website","project.sus.desc":"A web project introducing sustainability concepts.","project.sus.alt":"Preview of the sustainability website",
  "project.2048.desc":"A Python game project for practicing programming logic.","project.2048.alt":"Preview of the Python 2048 game",
  "project.chess.category":"Python · Software engineering",
  "project.chess.desc":"Offline desktop chess with an original rules engine, background AI, bilingual interface and local persistence. Automated testing and a portable Windows packaging pipeline.",
  "project.chess.alt":"Actual ChessGame screen with board, move history and AI diagnostics in English",
  "project.chess.metrics":"Local validation results","project.chess.tests":"locally passing tests","project.chess.positions":"positions compared","project.chess.releases":"View releases",
  "project.aps.title":"Solar energy website","project.aps.desc":"An academic project about solar energy and its applications.","project.aps.alt":"Preview of the solar energy website",
  "project.starbucks.title":"Web interface study","project.starbucks.desc":"Front-end development practice inspired by a commercial website.","project.starbucks.alt":"Preview of the web interface study",
  "project.mario.title":"Browser game","project.mario.desc":"An exercise in interaction and logic using HTML, CSS, and JavaScript.","project.mario.alt":"Preview of the browser game project",
  "projects.note":"Corporate solutions developed at CCEE are not published in this portfolio.",
  "contact.title":"Let’s connect.","contact.subtitle":"I’m open to new opportunities in automation, data, and systems integration in Brazil and internationally.","footer.top":"Back to top"
};
const keyed=[...document.querySelectorAll('[data-key]')];
const altNodes=[...document.querySelectorAll('[data-alt]')];
const ariaNodes=[...document.querySelectorAll('[data-aria]')];
const initial=new Map(keyed.map(e=>[e,e.textContent]));
const originalAlt=new Map(altNodes.map(e=>[e,e.alt]));
const originalAria=new Map(ariaNodes.map(e=>[e,e.getAttribute('aria-label')]));
const langButtons=[...document.querySelectorAll('[data-lang]')];
const themeButton=document.querySelector('#theme-toggle');
let lang='pt', theme='light';
function getPreference(key){try{return localStorage.getItem(key)}catch{return null}}
function setPreference(key,value){try{localStorage.setItem(key,value)}catch{}}
function setLanguage(next, store=true){
  lang=next==='en'?'en':'pt';
  document.documentElement.lang=lang==='en'?'en':'pt-BR';
  keyed.forEach(e=>e.textContent=lang==='en'?(EN[e.dataset.key]??initial.get(e)):initial.get(e));
  altNodes.forEach(e=>e.alt=lang==='en'?(EN[e.dataset.alt]??originalAlt.get(e)):originalAlt.get(e));
  ariaNodes.forEach(e=>e.setAttribute('aria-label',lang==='en'?(EN[e.dataset.aria]??originalAria.get(e)):originalAria.get(e)));
  document.querySelector('.project-image[aria-label]').setAttribute('aria-label',lang==='en'?'Admin dashboard':'Dashboard administrativo');
  langButtons.forEach(b=>{const active=b.dataset.lang===lang;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active)});
  document.querySelectorAll('.cv-link').forEach(a=>{a.href=lang==='en'?'assets/resume-en.pdf':'assets/curriculo.pdf';a.download=lang==='en'?'Renan_Kovachich_Resume_EN.pdf':'Renan_Kovachich_Curriculo_PT.pdf'});
  document.title=lang==='en'?'Renan Kovachich | Business Automation & Systems':'Renan Kovachich | Automação e Sistemas';
  document.querySelector('meta[name="description"]').content=lang==='en'?'Renan Kovachich — business automation, systems integration, and data analysis. Bilingual professional portfolio.':'Renan Kovachich — automação de processos, integração de sistemas e análise de dados. Portfólio profissional bilíngue.';
  updateThemeLabel();
  if(store){setPreference('rk-language',lang);try{const url=new URL(window.location.href);url.searchParams.set('lang',lang);window.history.replaceState({},'',url)}catch{}}
}
function updateThemeLabel(){
  const label=lang==='en'?(theme==='dark'?'Switch to light mode':'Switch to dark mode'):(theme==='dark'?'Ativar modo claro':'Ativar modo escuro');
  themeButton.setAttribute('aria-label',label);themeButton.title=label;
}
function setTheme(next,store=true){
  theme=next==='dark'?'dark':'light';
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#0c1722':'#f5f8fc';
  themeButton.querySelector('.theme-icon').textContent=theme==='dark'?'☀':'☾';
  updateThemeLabel();
  if(store)setPreference('rk-theme',theme);
}
langButtons.forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
themeButton.addEventListener('click',()=>setTheme(theme==='dark'?'light':'dark'));
let queryLang=new URLSearchParams(location.search).get('lang');
setLanguage(['pt','en'].includes(queryLang)?queryLang:getPreference('rk-language')??'pt',false);
setTheme(getPreference('rk-theme')??'light',false);
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const projectCards=[...document.querySelectorAll('[data-category]')];
filterButtons.forEach(b=>b.addEventListener('click',()=>{
  const filter=b.dataset.filter;
  filterButtons.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});
  projectCards.forEach(c=>c.hidden=filter!=='all'&&c.dataset.category!==filter);
}));
if('IntersectionObserver' in window){
  const links=[...document.querySelectorAll('.nav a')];
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+e.target.id;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}})
  },{rootMargin:'-15% 0px -60% 0px'});
  links.forEach(link=>{const section=document.querySelector(link.hash);if(section)observer.observe(section)});
}
document.querySelector('#year').textContent=new Date().getFullYear();
