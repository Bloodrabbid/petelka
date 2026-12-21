// Small comforts: the screen stays on while knitting, a short buzz confirms
// each stitch on phones that support it, and the keyboard works on a computer.
let awake=true,lock=null,wakeBusy=false
try{awake=localStorage.getItem('petelka.awake')!=='0'}catch{}
const canWake='wakeLock' in navigator
async function keepAwake(){
if(!canWake||wakeBusy)return
let want=awake&&(s.page===1||s.page===2)&&document.visibilityState==='visible'
if(want===!!lock)return
wakeBusy=true
try{
if(want){
lock=await navigator.wakeLock.request('screen')
lock.addEventListener('release',()=>{lock=null})
}else{let held=lock;lock=null;await held.release()}
}catch{lock=null}
wakeBusy=false
}
document.addEventListener('visibilitychange',keepAwake)
function wakeToggle(){
return canWake?btn(icon('sun',18)+'Экран не гаснет<i class="switch"></i>','toggleAwake()','link wake'+(awake?' on':''),'role="switch" aria-checked="'+awake+'"'):''
}
function toggleAwake(){
awake=!awake
try{localStorage.setItem('petelka.awake',awake?'1':'0')}catch{}
keepAwake()
if(s.page===2)(mode===MINE?mineWork:mode===SWEATER?swWork:work)()
}
function buzz(pattern){try{if(navigator.userActivation?.hasBeenActive!==false)navigator.vibrate?.(pattern)}catch{}}
window.addEventListener('keydown',e=>{
if(e.metaKey||e.ctrlKey||e.altKey||dialog.open||e.target.closest('input,textarea,select,[contenteditable]'))return
let onButton=e.target.closest('button,summary,a'),space=e.key===' '||e.key==='Enter'
if(mode===SWEATER&&s.page===2){
if(space&&!onButton){e.preventDefault();swTap()}
if(e.key==='Backspace'){e.preventDefault();swBack()}
return
}
if(mode===MINE){
if(s.page!==2||!mineItem())return
if(space&&!onButton){e.preventDefault();mineTap()}
if(e.key==='Backspace'){e.preventDefault();mineBack()}
return
}
if(s.page===2&&$('.control')){
if(space&&!onButton){e.preventDefault();current().end?finishRow():tick()}
if(e.key==='Backspace'){e.preventDefault();undo()}
}
if(s.page===1&&!wrong){
let f=s.frame,last=stepsNow().length-1
if(e.key==='ArrowRight'&&f<last)stepLesson(1)
if(e.key==='ArrowLeft'&&f)stepLesson(-1)
if(space&&!onButton){e.preventDefault();togglePlay()}
}
})
// Keeps a copy for knitting without a connection. Works on the published site only.
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})
