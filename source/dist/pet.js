'use strict';
const JERE_LEVELS=['Hento','Heräilevä','Kipinöivä','Voimakas','Salamajätti'];
const JERE_SPRITES=[
  {position:'0% 0%',scale:.78,x:50,y:65},
  {position:'50% 0%',scale:.55,x:51.2,y:70.7},
  {position:'100% 0%',scale:.67,x:50.6,y:62.5},
  {position:'0% 100%',scale:.78,x:52.5,y:56.1},
  {position:'50% 100%',scale:.9,x:45.1,y:44.9},
  {position:'50% 50%',scale:.96,x:49.8,y:48.8,asset:'assets/jere-level-5.png'}
];
const petUi={menu:false,selected:null,message:'',effect:''};
function jereState(data=progress){
  const hatched=data.completed.length>0,fed=data.pet?.fed||[],xp=fed.length,level=hatched?Math.min(5,1+Math.floor(xp/5)):0;
  return {hatched,xp,level,name:level?JERE_LEVELS[level-1]:'Muna',step:level===5?5:xp%5,available:data.masters.filter(id=>!fed.includes(id))};
}
function giveJereBadge(data,id){
  const before=jereState(data);
  if(!before.hatched||!before.available.includes(id))return null;
  data.pet.fed.push(id);
  return {before,after:jereState(data)};
}
function masteryMedal(){return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m14 32-2 12 12-6 12 6-2-12" fill="#e5ac2b"/><circle cx="24" cy="21" r="18" fill="#ffd45a" stroke="#e5ac2b" stroke-width="2"/><circle cx="24" cy="21" r="13" fill="none" stroke="#fff2b5" stroke-width="2"/><path d="m16 21 5 5 11-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';}
function petView(){
  const state=jereState(),sprite=JERE_SPRITES[state.level],hatching=state.hatched&&!progress.pet.hatchSeen;
  const mouthX=50+(sprite.x-50)*sprite.scale,mouthY=90+(sprite.y-90)*sprite.scale;
  if(petUi.selected&&!state.available.includes(petUi.selected))petUi.selected=null;
  const selected=LESSONS.find(l=>l.id===petUi.selected);
  return `<section class="pet-card ${state.hatched?'pet-hatched':'pet-unhatched'} ${hatching?'is-hatching':''} ${petUi.effect?`pet-${petUi.effect}`:''} ${selected?'pet-ready':''}" aria-labelledby="pet-title"><div class="pet-heading"><div><span class="small-label">Oma oppimiskaveri</span><h2 id="pet-title">${state.hatched?'Jere-Petteri':'Jere-Petterin muna'}</h2></div>${state.hatched?`<span class="pet-level">Taso ${state.level} · ${state.name}</span>`:'<span class="pet-level">Pieni alku odottaa</span>'}</div><div class="pet-layout"><div class="pet-home"><div class="pet-stage" style="--pet-scale:${sprite.scale};--pet-position:${sprite.position};--mouth-x:${mouthX}%;--mouth-y:${mouthY}%"><div class="pet-figure" style="${sprite.asset?`background-image:url('${sprite.asset}');background-size:100% 100%;clip-path:none`:""}" role="img" aria-label="${state.hatched?`Jere-Petteri, taso ${state.level}: ${state.name}. ${state.level===1?'Pieni sininen olento, jolla on hontelot jalat ja pieni kultainen kipinä.':state.level===5?'Suuri ja vahva sininen olento, jonka käsien ympärillä kiertää kultaisia salamoita.':'Sininen olento, jonka voima ja kultainen sähköharja kasvavat.'}`:'Valkoinen muna, jossa on sinisiä piiriviivoja ja kultaisia solmuja.'}"></div>${hatching?'<span class="pet-egg-shell pet-shell-left" aria-hidden="true"></span><span class="pet-egg-shell pet-shell-right" aria-hidden="true"></span>':''}${state.hatched?`<button type="button" id="pet-mouth" class="pet-mouth" aria-label="${selected?`Syötä Jere-Petterille osaamismerkki: ${esc(selected.name)}`:'Jere-Petterin suu. Valitse osaamismerkki valikosta ja syötä se tässä.'}" aria-describedby="pet-help"><span aria-hidden="true">＋</span></button>`:''}<span class="pet-floor" aria-hidden="true"></span>${petUi.effect?'<span class="pet-xp-pop" aria-hidden="true">+1 XP ✦</span>':''}</div><p class="pet-mood">${!state.hatched?'Täällä kasvaa tuleva oppimiskaverisi.':hatching?'Hei maailma! Jere-Petteri on kuoriutunut.':state.level===5?'Pieni alku. Aikamoinen Salamajätti.':state.level===1?'Pieni kipinä. Suuret suunnitelmat.':'Jokainen oivallus antaa lisää virtaa.'}</p>${state.hatched?`<span class="pet-total">${state.xp} XP yhteensä</span>`:""}</div><div class="pet-care">${!state.hatched?`<h3>Ensimmäinen oppitunti herättää Jere-Petterin.</h3><p>Suorita yksi oppitunti, niin muna kuoriutuu. Sen jälkeen voit kasvattaa Jere-Petteriä ruokkimalla sitä osaamismerkeillä.</p><button type="button" class="primary" id="pet-start">${progress.started?'Jatka ensimmäistä oppituntia':'Aloita ensimmäinen oppitunti'}</button>`:`<div class="pet-xp-heading"><strong>${state.level===5?'Viimeinen kehitysvaihe saavutettu':`Seuraava kehitys: ${JERE_LEVELS[state.level]}`}</strong><span>${state.level===5?`${state.xp} XP yhteensä`:`${state.step} / 5 XP`}</span></div><div class="pet-xp-track" role="progressbar" aria-label="Jere-Petterin kasvu seuraavaan kehitysvaiheeseen" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${state.step}" aria-valuetext="${state.level===5?`Viimeinen kehitysvaihe. ${state.xp} XP yhteensä.`:`${state.step} viidestä XP:stä. ${5-state.step} osaamismerkkiä seuraavaan kehitykseen.`}"><span style="width:${state.step/5*100}%"></span></div><p class="pet-help" id="pet-help">${state.level===5?'Jere-Petteri on nyt suurimmillaan. Voit ruokkia sitä edelleen ja kerätä lisää XP:tä.':'Yksi osaamismerkki antaa 1 XP:n. Jere-Petteri kehittyy aina viiden syötetyn merkin jälkeen.'}</p><div class="pet-stages" aria-label="Jere-Petterin kehitysvaiheet">${JERE_LEVELS.map((name,i)=>`<span class="${i+1<state.level?'done':i+1===state.level?'current':''}" ${i+1===state.level?'aria-current="step"':''} title="Taso ${i+1}: ${name}"><b>${i+1<state.level?'✓':i+1}</b><small>${name}</small></span>`).join('')}</div><button type="button" class="secondary pet-menu-toggle" id="pet-menu-toggle" aria-expanded="${petUi.menu}" aria-controls="pet-badges">${masteryMedal()}<span>Osaamismerkit <b>${state.available.length}</b></span><span aria-hidden="true">${petUi.menu?'−':'+'}</span></button><div class="pet-badge-menu" id="pet-badges" ${petUi.menu?'':'hidden'}>${state.available.length?`<p class="pet-menu-instruction">Raahaa merkki Jere-Petterin suuhun tai valitse merkki ja paina suuta.</p><div class="pet-badges" role="group" aria-label="Syötettävät osaamismerkit">${state.available.map(id=>{const lesson=LESSONS.find(l=>l.id===id);return `<button type="button" class="pet-badge ${petUi.selected===id?'selected':''}" draggable="false" data-pet-badge="${id}" aria-pressed="${petUi.selected===id}" aria-label="Valitse osaamismerkki: ${esc(lesson.name)}. Antaa Jere-Petterille yhden XP:n."><span class="pet-badge-handle" aria-hidden="true">${masteryMedal()}</span><span>${esc(lesson.name)}</span><small>+1 XP</small></button>`;}).join('')}</div>`:`<div class="pet-empty"><strong>${progress.masters.length?'Kaikki ansaitut merkit on syötetty.':'Ensimmäinen herkkupala odottaa.'}</strong><p>Ansaitse uusi osaamismerkki ratkaisemalla aiheen kaksi kertaushaastetta itsenäisesti.</p><button type="button" class="text-button" data-view="review">Siirry kertaukseen →</button></div>`}<p class="pet-badge-note">Merkin voi syöttää kerran. Saavutuksesi ja oppimispisteesi säilyvät.</p></div><p class="pet-selection">${selected?`Valittu: ${esc(selected.name)}. Paina Jere-Petterin suuta syöttääksesi merkin.`:state.available.length?'Avaa merkkivalikko ja anna Jere-Petterille lisää virtaa.':'Osaamismerkit saat Kertaus-osiosta.'}</p>`}<p id="pet-status" class="pet-status" role="status" aria-live="polite">${esc(petUi.message)}</p></div></div></section>`;
}
function feedJere(id){
  const result=giveJereBadge(progress,id);
  if(!result){petUi.message='Tätä merkkiä ei voi syöttää. Valitse vielä käyttämätön osaamismerkki.';render('pet-menu-toggle');return false;}
  petUi.selected=null;petUi.effect=result.after.level>result.before.level?'evolved':'fed';petUi.menu=true;
  petUi.message=result.after.level>result.before.level?`Jere-Petteri kehittyi! Taso ${result.after.level}: ${result.after.name}. +1 XP.`:`Nam! Jere-Petteri sai 1 XP:n.${result.after.level<5?` Vielä ${5-result.after.step} merkkiä seuraavaan kehitykseen.`:''}`;
  persist();render('pet-menu-toggle');return true;
}
function bindPet(){
  const card=document.querySelector('.pet-card');if(!card)return;
  if(progress.completed.length&&!progress.pet.hatchSeen){progress.pet.hatchSeen=true;persist();}
  document.getElementById('pet-start')?.addEventListener('click',continueFromHome);
  document.getElementById('pet-menu-toggle')?.addEventListener('click',()=>{petUi.menu=!petUi.menu;petUi.effect='';render('pet-menu-toggle');});
  const mouth=document.getElementById('pet-mouth');
  const dragEnd=()=>{card.classList.remove('pet-dragging','pet-over-mouth');};
  const hovering=(x,y)=>{if(!mouth)return false;const r=mouth.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;};
  mouth?.addEventListener('click',()=>{if(petUi.selected)feedJere(petUi.selected);else{petUi.menu=true;petUi.effect='';petUi.message=jereState().available.length?'Valitse ensin osaamismerkki valikosta.':'Ansaitse osaamismerkki Kertaus-osiossa, niin voit ruokkia Jere-Petteriä.';render('pet-menu-toggle');}});
  mouth?.addEventListener('dragover',e=>{if(jereState().available.includes(petUi.selected)){e.preventDefault();e.dataTransfer.dropEffect='move';card.classList.add('pet-over-mouth');}});
  mouth?.addEventListener('dragleave',()=>card.classList.remove('pet-over-mouth'));
  mouth?.addEventListener('drop',e=>{e.preventDefault();const id=e.dataTransfer.getData('application/x-piiri-badge');dragEnd();feedJere(id);});
  document.querySelectorAll('[data-pet-badge]').forEach(button=>{
    const id=button.dataset.petBadge;
    button.addEventListener('click',()=>{if(button.dataset.dragged==='true'){delete button.dataset.dragged;return;}petUi.selected=petUi.selected===id?null:id;petUi.effect='';petUi.message='';render(petUi.selected?'pet-mouth':undefined);});
    button.addEventListener('dragstart',e=>{petUi.selected=id;e.dataTransfer.setData('application/x-piiri-badge',id);e.dataTransfer.effectAllowed='move';card.classList.add('pet-dragging');});
    button.addEventListener('dragend',dragEnd);
    button.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      if(e.pointerType!=='mouse'&&!e.target.closest('.pet-badge-handle'))return;
      const startX=e.clientX,startY=e.clientY;let ghost=null,moved=false;
      button.setPointerCapture(e.pointerId);
      const move=event=>{if(!moved&&Math.hypot(event.clientX-startX,event.clientY-startY)<8)return;if(!moved){moved=true;petUi.selected=id;ghost=document.createElement('div');ghost.className='pet-drag-ghost';ghost.innerHTML=masteryMedal();document.body.appendChild(ghost);card.classList.add('pet-dragging');}event.preventDefault();ghost.style.left=event.clientX+'px';ghost.style.top=event.clientY+'px';card.classList.toggle('pet-over-mouth',hovering(event.clientX,event.clientY));};
      const finish=event=>{button.removeEventListener('pointermove',move);button.removeEventListener('pointerup',finish);button.removeEventListener('pointercancel',finish);ghost?.remove();dragEnd();if(moved){button.dataset.dragged='true';if(event.type==='pointerup'&&hovering(event.clientX,event.clientY))feedJere(id);else{petUi.effect='';petUi.message='Merkkiä ei syötetty. Voit myös valita merkin ja painaa Jere-Petterin suuta.';render('pet-mouth');}}};
      button.addEventListener('pointermove',move);button.addEventListener('pointerup',finish);button.addEventListener('pointercancel',finish);
    });
  });
  card.addEventListener('animationend',e=>{if(e.animationName==='jere-bounce'||e.animationName==='jere-evolve'){petUi.effect='';card.classList.remove('pet-fed','pet-evolved');}});
}
