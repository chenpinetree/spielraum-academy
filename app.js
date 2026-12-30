const home=document.getElementById('home'),detail=document.getElementById('detail'),pause=document.getElementById('pause');
const links=[...document.querySelectorAll('.detail-header nav a')];
let chosen='symmetric';try{chosen=localStorage.getItem('academy-layout')||'symmetric'}catch{}
function layout(which){chosen=which;home.classList.toggle('below',which==='below');document.querySelectorAll('[data-layout]').forEach(b=>{const active=b.dataset.layout===which;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});try{localStorage.setItem('academy-layout',which)}catch{}}
document.querySelectorAll('[data-layout]').forEach(b=>b.addEventListener('click',()=>layout(b.dataset.layout)));layout(chosen);
// Sequential background video carousel: ppt -> 3dmodel -> onlinemeeting (WebM + MP4)
const filmVideos=[...document.querySelectorAll('#film-videos .film-video')];
const reducedBackground=matchMedia('(prefers-reduced-motion: reduce)');
let backgroundPaused=reducedBackground.matches, currentVideoIndex=0, playbackAttempt=0;
function syncPause(){
  pause.querySelector('span').textContent=backgroundPaused?'▶':'Ⅱ';
  const label=backgroundPaused?'Play background animation':'Pause background animation';
  pause.setAttribute('aria-label',label);pause.title=label;
}
function ensureVideoSources(video){
  let updated=false;
  video.querySelectorAll('source[data-src]').forEach(source=>{
    if(!source.getAttribute('src')){
      source.setAttribute('src',source.dataset.src);
      updated=true;
    }
  });
  if(updated){
    video.preload='auto';
    video.load();
  }
}
function preloadNextVideo(index){
  if(!filmVideos.length)return;
  const nextIndex=(index+1)%filmVideos.length;
  ensureVideoSources(filmVideos[nextIndex]);
}
function setActiveVideo(index){
  currentVideoIndex=((index%filmVideos.length)+filmVideos.length)%filmVideos.length;
  filmVideos.forEach((v,i)=>v.classList.toggle('is-active',i===currentVideoIndex));
}
function stopBackground(){
  playbackAttempt++;
  filmVideos.forEach(v=>v.pause());
}
function playCurrentVideo(resetTime=false){
  if(home.hidden||backgroundPaused||!filmVideos.length)return;
  const run=++playbackAttempt;
  const active=filmVideos[currentVideoIndex];
  ensureVideoSources(active);
  filmVideos.forEach((v,i)=>{if(i!==currentVideoIndex)v.pause();});
  if(resetTime)try{active.currentTime=0}catch{}
  active.muted=true;
  const playback=active.play();
  if(playback&&playback.catch)playback.catch(()=>{if(run===playbackAttempt){/* autoplay blocked */}});
}
function startBackground(){
  if(home.hidden||backgroundPaused){stopBackground();return}
  playCurrentVideo(false);
}
function advanceVideo(){
  if(home.hidden||backgroundPaused||!filmVideos.length)return;
  setActiveVideo(currentVideoIndex+1);
  playCurrentVideo(true);
}
filmVideos.forEach((v,i)=>{
  v.addEventListener('playing',()=>{if(i===currentVideoIndex&&!backgroundPaused&&!home.hidden)preloadNextVideo(i);});
  v.addEventListener('ended',()=>{if(i===currentVideoIndex)advanceVideo();});
  v.addEventListener('error',()=>{if(i===currentVideoIndex&&!backgroundPaused&&!home.hidden)advanceVideo();});
});
pause.addEventListener('click',()=>{
  backgroundPaused=!backgroundPaused;
  if(backgroundPaused)stopBackground();else startBackground();
  syncPause();
});
const onReducedChange=()=>{backgroundPaused=reducedBackground.matches;if(backgroundPaused)stopBackground();else startBackground();syncPause();};
if(reducedBackground.addEventListener)reducedBackground.addEventListener('change',onReducedChange);
else if(reducedBackground.addListener)reducedBackground.addListener(onReducedChange);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopBackground();else startBackground();});
setActiveVideo(0);
syncPause();
function pageControls(key,selection){
 if(key==='seminar'){
  const form=document.querySelector('#enquiry-form');
  const locationField=document.getElementById('location-field');
  function updateFormat(){
    const online=form.elements.format.value==='Online Seminar';
    locationField.hidden=online;form.elements.location.disabled=online;
  }
  form.querySelectorAll('input[name="format"]').forEach(radio=>radio.addEventListener('change',updateFormat));
  updateFormat();
  document.querySelectorAll('[data-topic]').forEach(button=>button.addEventListener('click',()=>{form.elements.topic.value=window.academyTopics[Number(button.dataset.topic)];document.getElementById('enquiry').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});form.elements.topic.focus({preventScroll:true});}));
  form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const body=['Hello spielRaum Academy,','','I would like to enquire about a seminar.','',`Name: ${f.get('name')}`,`Organisation: ${f.get('organisation')||'—'}`,`Email: ${f.get('email')}`,`Seminar format: ${f.get('format')}`,...(f.get('format')==='On-site Seminar'?[`Location: ${f.get('location')||'—'}`]:[]),`Topic: ${f.get('topic')}`,'',f.get('message')||'','Thank you!'].join('\n');location.href='mailto:academy@spielbau.de?subject='+encodeURIComponent('International seminar enquiry — '+f.get('topic'))+'&body='+encodeURIComponent(body)});
 }

 if(key==='virtual'){
  const choices=[...document.querySelectorAll('[data-virtual-format]')];
  let selected='digital';
  try{const saved=sessionStorage.getItem('academy-virtual-format');if(choices.some(b=>b.dataset.virtualFormat===saved))selected=saved}catch{}
  function chooseFormat(value){
   choices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.virtualFormat===value)));
   try{sessionStorage.setItem('academy-virtual-format',value)}catch{}
  }
  choices.forEach(button=>button.addEventListener('click',()=>chooseFormat(button.dataset.virtualFormat)));
  chooseFormat(selected);
 }
}

function show(){const [key,selection]=location.hash.slice(1).split('/'),page=window.pages[key];if(page){home.hidden=true;detail.hidden=false;stopBackground();document.getElementById('detail-content').innerHTML=page;links.forEach(a=>a.getAttribute('href')==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));document.title=links.find(a=>a.getAttribute('href')==='#'+key)?.textContent+' | spielRaum Academy';pageControls(key,selection);}else{home.hidden=false;detail.hidden=true;startBackground();document.title='spielRaum Academy | Where science meets play.';}window.scrollTo(0,0)}
window.addEventListener('hashchange',show);show();
