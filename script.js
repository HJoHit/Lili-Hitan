// ===== Personalización =====
const NOMBRE = 'Liliana';
const tituloEl = document.getElementById('titulo');
if (tituloEl) tituloEl.textContent = `Para ${NOMBRE}, con todo mi amor 💌`;

// ===== Fotos que “saltan” al aparecer =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting){ entry.target.classList.add('show'); observer.unobserve(entry.target); } });
}, { threshold: 0.25 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Confeti =====
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
function resize(){ canvas.width = innerWidth; canvas.height = innerHeight; }
resize(); addEventListener('resize', resize);
let pieces = [];
function makeConfetti(n=250){
  pieces = [];
  const colors = ['#ff3e90','#ff9ac2','#ffd1e8','#ff6fa8','#ffb3d1','#fff'];
  for(let i=0;i<n;i++){
    pieces.push({ x: Math.random()*canvas.width, y: Math.random()*-canvas.height, r: 4 + Math.random()*5, c: colors[Math.floor(Math.random()*colors.length)], v: 2 + Math.random()*3, a: Math.random()*Math.PI*2 });
  }
}
function draw(){ ctx.clearRect(0,0,canvas.width, canvas.height); for(const p of pieces){ p.y += p.v; p.a += 0.02; const sway = Math.sin(p.a) * 1.5; ctx.beginPath(); ctx.fillStyle = p.c; ctx.arc(p.x + sway, p.y, p.r, 0, Math.PI*2); ctx.fill(); } if (pieces.some(p => p.y < canvas.height + p.r)) requestAnimationFrame(draw); }

document.getElementById('btnConfetti').addEventListener('click', ()=>{ makeConfetti(320); draw(); });

// Dispara confeti cuando el último párrafo aparece
const finalParagraph = document.querySelector('.letter p.final');
if (finalParagraph){ const endObs = new IntersectionObserver((entries)=>{ if(entries[0].isIntersecting){ makeConfetti(320); draw(); endObs.disconnect(); } }, {threshold: 0.6}); endObs.observe(finalParagraph); }

// ===== Contador a 7 de febrero =====
function daysUntilNextFeb7(now = new Date()){
  const y = now.getFullYear();
  const todayMid = new Date(now); todayMid.setHours(0,0,0,0);
  const targetThisYear = new Date(y, 1, 7); // feb=1
  const target = (todayMid.getTime() <= targetThisYear.getTime()) ? targetThisYear : new Date(y + 1, 1, 7);
  const msPerDay = 24*60*60*1000;
  return Math.ceil((target.getTime() - todayMid.getTime()) / msPerDay);
}
function renderAnniversaryCounter(){ const el = document.getElementById('daysToAnniv'); if (!el) return; const days = daysUntilNextFeb7(); el.textContent = String(days); if (days === 0){ const hero = document.querySelector('.hero'); if (hero){ const note = document.createElement('div'); note.className = 'anniv'; note.innerHTML = '¡Feliz aniversario, Liliana! 💞 Gracias por estar conmigo.'; hero.appendChild(note);} makeConfetti(460); draw(); } }
renderAnniversaryCounter();
const millisToMidnight = (()=>{ const now=new Date(); const t=new Date(now); t.setHours(24,0,0,0); return t.getTime()-now.getTime(); })();
setTimeout(()=>{ renderAnniversaryCounter(); setInterval(renderAnniversaryCounter, 24*60*60*1000); }, millisToMidnight);

// ===== Control de vistas (portada primero) =====
(function(){
  const setView = (view)=>{ document.body.setAttribute('data-view', view); };
  if (location.hash === '#carta') setView('letter'); else setView('cover');
  const openBtn = document.getElementById('openLetterBtn');
  if (openBtn){
    openBtn.addEventListener('click', ()=>{
      setView('letter');
      if (location.hash !== '#carta') history.pushState(null, '', '#carta');
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hero = document.querySelector('.hero');
      if (hero) hero.scrollIntoView({behavior: prefersReduced ? 'auto' : 'smooth'});
    });
  }
  window.addEventListener('hashchange', ()=>{ setView(location.hash === '#carta' ? 'letter' : 'cover'); });
})();
