'use strict';
const mast = document.querySelector('.mast');
const toggle = mast.querySelector('.menu-toggle');
const nav = mast.querySelector('nav');
function setMenu(open, restoreFocus=false) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.firstElementChild.textContent = open ? 'Schliessen' : 'Menü';
  mast.classList.toggle('is-open',open);
  document.body.classList.toggle('open',open);
  if (open) nav.querySelector('a').focus({preventScroll:true});
  if (restoreFocus) toggle.focus({preventScroll:true});
}
toggle.addEventListener('click',()=>setMenu(!mast.classList.contains('is-open')));
mast.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{
  if(!mast.classList.contains('is-open'))return;
  if(e.key==='Escape'){setMenu(false,true);return}
  if(e.key==='Tab'){
    const first=mast.querySelector('.signature');
    if(e.shiftKey && document.activeElement===first){e.preventDefault();toggle.focus()}
    else if(!e.shiftKey && document.activeElement===toggle){e.preventDefault();first.focus()}
  }
});
matchMedia('(min-width:741px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
window.addEventListener('pageshow',()=>setMenu(false));
const frames=[...document.querySelectorAll('.frames button')];
const scenes=[...document.querySelectorAll('.scene')];
function choose(i) {
  frames.forEach((item,n)=>{
    item.setAttribute('aria-pressed',String(n===i));
    scenes[n].classList.toggle('current',n===i);
    scenes[n].setAttribute('aria-hidden',String(n!==i));
  });
}
frames.forEach((item,i)=>{
  item.addEventListener('click',()=>choose(i));
  item.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    const next=(i+(e.key==='ArrowLeft'?-1:1)+frames.length)%frames.length;
    choose(next);
    frames[next].focus({preventScroll:true});
  });
});
const hero=document.querySelector('.hero');
if(hero) {
  let start;
  hero.addEventListener('touchstart',event=>{start=event.touches.length===1?event.touches[0]:null},{passive:true});
  hero.addEventListener('touchend',event=>{
    if(!start||!event.changedTouches.length)return;
    const touch=event.changedTouches[0];
    const dx=touch.clientX-start.clientX,dy=touch.clientY-start.clientY;
    if(Math.abs(dx)>56 && Math.abs(dy)<Math.abs(dx)*.55) {
      const index=frames.findIndex(f=>f.getAttribute('aria-pressed')==='true');
      choose((index+(dx<0?1:-1)+frames.length)%frames.length);
    }
    start=null;
  },{passive:true});
}
const views=document.querySelectorAll('[data-mode]');
views.forEach(button=>button.addEventListener('click',()=>{
  document.querySelector('.projects').dataset.view=button.dataset.mode;
  views.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
}));
const brief=document.querySelector('#brief');
if(brief){
  const idea=brief.querySelector('#idea');
  const notice=brief.querySelector('#notice');
  const reset=()=>{notice.textContent='Du prüfst und sendest die Anfrage in deinem E-Mail-Programm.';idea.setCustomValidity('')};
  brief.addEventListener('input',reset);
  function chooseInquiry(topic) {
    const options=[...brief.querySelectorAll('input[name="thema"]')];
    const selected=options.find(item=>item.value===topic);
    if(selected)selected.checked=true;
    reset();
  }
  chooseInquiry(new URL(location.href).searchParams.get('thema'));
  document.querySelectorAll('[data-inquiry]').forEach(a=>a.addEventListener('click',()=>chooseInquiry(a.dataset.inquiry)));
  function prepare() {
    if(!idea.value.trim()) {idea.setCustomValidity('Beschreibe kurz deine Idee.');idea.reportValidity();return}
    const selection=new FormData(brief).getAll('thema').join(', ');
    const subject='Projektanfrage'+(selection?' – '+selection:'');
    const text='Hallo Eric,\n\n'+(selection?'Ich interessiere mich für '+selection+'.\n\n':'')+idea.value.trim()+'\n\nFreundliche Grüsse';
    return {subject,text};
  }
  brief.addEventListener('submit',event=>{
    event.preventDefault();
    const draft=prepare();
    if(!draft)return;
    notice.textContent='Wenn sich kein E-Mail-Programm öffnet, kopiere die Anfrage und schicke sie an earekhandia@gmail.com.';
    location.href='mailto:earekhandia@gmail.com?subject='+encodeURIComponent(draft.subject)+'&body='+encodeURIComponent(draft.text);
  });
  document.querySelector('#copy').addEventListener('click',async ()=>{
    const draft=prepare();
    if(!draft)return;
    try {
      await navigator.clipboard.writeText(draft.text);
      notice.textContent='Anfrage kopiert. Du kannst sie jetzt an earekhandia@gmail.com senden.';
    } catch {
      idea.focus();idea.select();
      notice.textContent='Markierten Text kopieren und an earekhandia@gmail.com senden.';
    }
  });
}
const zoom=document.querySelector('#zoom');
if(zoom){
  const image=zoom.querySelector('img');
  const caption=zoom.querySelector('figcaption');
  document.querySelectorAll('.zoomable').forEach(button=>button.addEventListener('click',()=>{
    const src=button.querySelector('img');
    image.src=src.currentSrc||src.src;
    image.alt=src.alt;
    caption.textContent=src.alt;
    zoom.showModal();
    document.body.classList.add('open');
  }));
  zoom.addEventListener('click',event=>{if(!event.target.matches('img'))zoom.close()});
  zoom.addEventListener('close',()=>document.body.classList.remove('open'));
}

