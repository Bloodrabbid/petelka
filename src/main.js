const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const paths={
needles:'M4 4l16 17M20 4L4 21M5 2a2 2 0 1 1-3 3 2 2 0 1 1 3-3ZM22 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
hook:'M4 20L18 6c4-4-1-6-2-3M4 18l2 2M12 10l2 2M10 17l-3 4q-2 2-4 0t0-4l7-7',
play:'M6 4v16l14-8z',pause:'M8 5v14M16 5v14', expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',

form:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
join:'M4 8l8-4 9 4-9 4zM3 12l9 4 9-4M3 16l9 4 9-4',
cloud:'M7 19a5 5 0 0 1-1-10 6.8 6.8 0 0 1 13 1 4.6 4.6 0 0 1-1 9H7M9 13l2 2 4-4',
ruler:'M2 16L16 2l6 6L8 22zM6 12l3 3M9 9l2 2M12 6l3 3',
density:'M6 2v20M12 2v20M18 2v20M2 6h20M2 12h20M2 18h20',
check:'M5 12l5 5 9-10',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.3',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v.5M12 17v.1',
calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2M8 6h8v3H8zM8 13h.1m3.9 0h.1M16 13v4M8 17h.1m3.9 0h.1',
stitches:'M2 15q4-11 7 0t7 0 6-4M2 16q-2-6 3-8M9 14q-1-9 5-5t-1 8',
chain:'M1 14a3 3 0 0 1 3-4h3a3 3 0 0 1 0 6H4q-2 0-3-2M8 13h3m2 0h3M9 10q3-2 6 0M9 16q3 2 6 0M17 10h3a3 3 0 1 1 0 6h-3a3 3 0 0 1 0-6',
rows:'M4 6h16M4 12h16M4 18h16',
down:'M6 9l6 6 6-6',go:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
repeat:'M4 5v6h6M4 11a8 8 0 1 1 1 6',
bulb:'M9 18q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4M12 18v-6m-2-2 2 2 2-2',
pen:'M4 15L16 3q2-2 5 2v2L9 19l-6 2zM14 5l5 5M4 15l5 4',
close:'M5 5l14 14M19 5L5 19',undo:'M4 10l6-6M4 10l6 6M5 10h10q8 0 5 7-1 3-6 3',
sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M19.1 4.9l-1.5 1.5M6.4 17.6l-1.5 1.5',
bag:'M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2',
snow:'M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 4l3 2 3-2M9 20l3-2 3 2',
drop:'M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12',
sparkle:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v4m-2-2h4',
upload:'M12 16V4m-5 5 5-5 5 5M4 16v3q0 2 2 2h12q2 0 2-2v-3',
trash:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6',
copy:'M9 8h11v13H9zM15 8V3H4v13h5',
key:'M21 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M14.2 10.8L4 21M7 18l2.5 2.5M10.5 14.5l2.5 2.5',
image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9v.1',
search:'M17 11a6 6 0 1 1-12 0 6 6 0 1 1 12 0M15.5 15.5L21 21',
ball:'M19 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M3 16Q8 7 17 7M6 19Q10 10 18 10M10 20q2-6 9-7M5 6q3 0 6 3M3 9l5 2M16 19q3-2 4 0t3-1M14 5l4-4m0 6 4-3'
}
function icon(k,n=22){
const shape=k==='sq'||k==='rect'
return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape?`<rect x="${k==='sq'?4:1}" y="4" width="${k==='sq'?16:22}" height="16" rx="2" stroke-dasharray="2.2 2.7"/>`:`<path d="${paths[k]}"/>`}</svg>`
}
const blank=()=>({r:0,i:0,done:false})
const fresh=()=>({page:0,square:true,w:'38',h:'38',g:'',v:'',hook:'',yarn:'',sw:'',sh:'',grams:'',mw:'',mh:'',real:'',sample:false,test:blank(),piece:blank(),lesson:0,frame:0,assembly:0})
const patterns=['Вафельный узор','Шахматка','Платочная вязка','Резинка 1 × 1','Свитер-паутинка','Мои схемы']
// Project 4 is a garment with its own measurements and progress. Project 5 is the
// section for the user's own patterns: it keeps only the screen and the converter fields.
const MINE=5
const projects=patterns.map((name,i)=>i===4?Object.assign(fresh(),sweaterDefaults()):i===MINE?Object.assign(fresh(),{dq:'',dw:0,ca:'',cb:'',cn:'',cm:'',ck:''}):fresh())
let mode=0,previousKnit=1
const storageKey=i=>i?'petelka.knit.'+i:'petelka1'
try{
projects.forEach((o,i)=>Object.assign(o,JSON.parse(localStorage.getItem(storageKey(i)))||{}))
mode=Number(localStorage.getItem('petelka.mode'))||0
if(!projects[mode])mode=0
previousKnit=(mode<MINE&&mode)||Number(localStorage.getItem('petelka.last'))||1
if(!(previousKnit>0&&previousKnit<MINE))previousKnit=1
}catch{}
let s=projects[mode]
if(!(s.page>=0&&s.page<4))s.page=0
function changeMode(id,pattern=false){
if(id===mode)return
let page=pattern||id===MINE||mode===MINE?0:s.page
stopPlayer();save()
mode=id;if(id&&id!==MINE)previousKnit=id
s=projects[id];wrong=side=false
s.page=page
render()
if(!pattern)window.scrollTo(0,0)
}
const multiple=()=>[3,4,1,2][mode]
const sampleSize=()=>mode?[16,16]:[12,7]
function switcher(){
// In «Мои схемы» the switch shows the tool of the open pattern, if there is one.
let tool=mode===MINE?mineTool():mode?'needles':'hook'
return '<div class="switcher">'+['Крючок','Спицы'].map((t,i)=>{let on=tool===(i?'needles':'hook');return btn(icon(i?'needles':'hook',20)+t,'changeMode('+(i?previousKnit:0)+')',on?'picked':'','aria-pressed="'+on+'"')}).join('')+'</div>'
}
function swatches(){return swChoice()}
function save(){
let saved=true
try{localStorage.setItem(storageKey(mode),JSON.stringify(s));localStorage.setItem('petelka.mode',mode);localStorage.setItem('petelka.last',previousKnit)}catch{saved=false}
if($('.saved'))$('.saved').innerHTML=saved?icon('cloud',18)+'Сохранено':'Без сохранения'
}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const num=k=>/^\d+([.,]\d+)?$/.test(s[k])?Number(String(s[k]).replace(',','.')):0
const fmt=n=>Number(n.toFixed(3)).toLocaleString('ru-RU')
// Russian plural: forms for 1, 2-4 and 5+.
const plural=(n,forms)=>forms[n%10===1&&n%100!==11?0:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?1:2]
const loops=n=>n+' '+plural(n,['петля','петли','петель'])
const rowsWord=n=>n+' '+plural(n,['ряд','ряда','рядов'])
const btn=(name,action,cls='',extra='')=>`<button class="${cls}" onclick="${action}" ${extra}>${name}</button>`
const next=(name,action)=>btn(name+icon('go'),action,'primary')
const tip=(text,title='Совет для плюшевой пряжи')=>`<div class="tip">${icon('bulb',25)}<div><b>${title}</b>${text}</div></div>`
const heading=(k,t)=>`<h2>${icon(k,25)}${t}</h2>`
const kick=i=>`<div class="kicker"><span>Шаг ${i+1} из 4</span>${[0,1,2,3].map(j=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>`
const title=(i,t)=>`<div class="title">${kick(i)}<h1>${t}</h1></div>`
function render(){
stopPlayer();document.body.dataset.mode=mode
$('header .wrap').innerHTML=`<div class="brand">${icon('ball',43)}Петелька</div><nav aria-label="Этапы">${(mode===MINE?['Схемы','Обзор','Вяжу','Словарь']:mode===SWEATER?['Мерки','Приёмы','Вяжу','Уход']:['Форма','Как вязать','Вяжу','Сборка']).map((t,i)=>btn(icon(['form','book','ball','join'][i])+t,'go('+i+')',s.page===i?'on':'',s.page===i?'aria-current="step"':'')).join('')}</nav>${switcher()}`
save()
;(mode===MINE?[mineHome,mineAbout,mineWork,dictPage]:mode===SWEATER?[swForm,()=>lesson(),swWork,swCare]:[form,()=>lesson(),()=>work(),()=>assembly()])[s.page]()
keepAwake()
}
// The browser's back button walks through the screens and closes an open
// dialog. dialogEntry is true while the open dialog owns a history entry.
let dialogEntry=false
function go(page){
let moved=page!==s.page,over=dialog.open&&dialogEntry
dialogEntry=false
dialog.close();show(page)
try{
if(over){if(moved)history.replaceState({page},'');else history.back()}
else if(moved)history.pushState({page},'')
}catch{}
}
function show(page){if(!page)s.sample=false;s.page=page;render();window.scrollTo(0,0)}
try{history.replaceState({page:s.page},'')}catch{}
window.addEventListener('popstate',e=>{
if(dialog.open){dialogEntry=false;dialog.close();return}
let page=e.state?.page
if(typeof page==='number'&&page!==s.page)show(page)
})
dialog.addEventListener('close',()=>{
// A dialog reopened before this event arrived keeps the same entry.
if(!dialogEntry||dialog.open)return
dialogEntry=false
try{history.back()}catch{}
})
// A tap on the dimmed backdrop closes the dialog.
dialog.addEventListener('click',e=>{
if(e.target!==dialog)return
let box=dialog.getBoundingClientRect()
if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
})
function popup(t,html){
dialog.innerHTML=`<div class="stack"><div class="between"><h2>${t}</h2>${btn(icon('close'),'dialog.close()','close','aria-label="Закрыть"')}</div>${html}</div>`
if(!dialog.open){
if(!dialogEntry)try{history.pushState({dialog:true,page:s.page},'');dialogEntry=true}catch{}
dialog.showModal()
}
dialog.scrollTop=0
}
function input(k,label,ph,step=false){
let field=`<input id="${k}" aria-label="${label}" maxlength="${['hook','yarn'].includes(k)?120:10}" value="${esc(s[k])}" placeholder="${ph}" ${['hook','yarn'].includes(k)?'':'inputmode="decimal"'} oninput="update('${k}',this.value)">`
if(step)field=`<div class="stepper">${btn('−',`adjust('${k}',-1)`,'',`aria-label="Уменьшить — ${label}"`)}${field}${btn('+',`adjust('${k}',1)`,'',`aria-label="Увеличить — ${label}"`)}</div>`
return `<div><label for="${k}">${label}</label>${field}</div>`
}
function adjust(k,d){let val=String(Math.max(1,+(num(k)+d).toFixed(3)));$('#'+k).value=val;update(k,val)}
function update(k,val){
s[k]=val
if(s.square&&['w','h'].includes(k)){
let other=k==='w'?'h':'w';s[other]=val;$('#'+other).value=val
}
save()
if($('#results')&&['w','h','v','g'].includes(k))results()
if($('#weight'))weight()
if(k==='real')widthHint()
if(mode===SWEATER){swResults();swShop()}
if(mode===MINE)mineUpdate(k)
}
function choose(square){s.square=square;if(square){s.h=s.w;$('#h').value=s.h}shapes();results();weight();save()}
function shapes(){
$('.shapes').innerHTML=['Квадрат','Прямоугольник'].map((t,i)=>{
let on=s.square===!i
return btn(icon(i?'rect':'sq',30)+t+(on?'<b>'+icon('check',15)+'</b>':''),'choose('+!i+')',on?'on':'','aria-pressed="'+on+'"')
}).join('')
}
function form(){
main.innerHTML=`<section class="cover"><div class="macro photo${mode}"></div><div class="intro">
${kick(0)}<h1>${mode===0?'Вафельный <em>узор</em>':patterns[mode]}</h1>
<p>${['Рельефные ячейки крючком','Квадраты из лицевых и изнаночных петель','Только лицевые петли в каждом ряду','Чередуйте лицевые и изнаночные петли'][mode]}</p>
<div class="row">${btn(icon('play',19)+'Смотреть урок','watchIntro()','watch')}${btn(icon('density',18)+'Схема узора','reference()','openMap')}</div></div></section>
${mode?swatches():mineCard()}
<div class="cols"><section class="card form">
${heading('ruler','Форма и размер')}
<div class="grid shapes"></div>
<div class="grid">${input('w','Ширина, см','38',true)}${input('h','Высота, см','38',true)}</div>
<div class="row note">${icon('info',17)}38 × 38 см — передняя часть чехла для подушки 40 × 40 см</div>
<hr><div class="between density">${heading('density','Плотность вязания')}${btn(icon('help',17)+'Как измерить?','sampleInfo()','link')}</div>
<div class="grid">${input('g','Петель в 10 см','Например, 12')}${input('v','Рядов в 10 см','Например, 8')}</div>
<hr><details><summary>${icon('pen')}&#8203;${mode?'Спицы':'Крючок'} и пряжа${icon('down',19)}</summary><div class="grid">${input('hook',mode?'Номер спиц':'Номер крючка','6 мм')}${input('yarn','Пряжа','Плюш, мята')}</div></details>
</section>
<aside class="stack"><section class="card mint calc"><div class="between">${heading('calc','Ваш расчёт')}<div class="saved"></div></div><div id="results" aria-live="polite"></div></section>
<details class="card compact"><summary>${icon('ball',25)}Расход пряжи${icon('down',19)}</summary><div class="stack"><p>${mode?'Взвесьте и измерьте образец выбранного узора.':'На рельефный узор уходит примерно в полтора раза больше пряжи. Взвесьте весь вафельный образец и измерьте его.'}</p><div class="grid">${input('sw','Ширина, см','10')}${input('sh','Высота, см','10')}</div>${input('grams','Вес образца, г','15')}<p id="weight" aria-live="polite"></p></div></details>
${mode?tip('Замеряйте каждый узор отдельно. Снимите образец со спиц, постирайте и высушите на ровной поверхности. Резинку измеряйте без растяжения.','Точный размер'):tip('Плюш сглаживает рельеф. Ячейки получатся мягкими «подушечками» — это нормально.')}</aside></div>`
save()
shapes();results();weight()
}
function weight(){
let area=num('sw')*num('sh'),g=num('grams'),a=num('w')*num('h')
$('#weight').innerHTML=area*g*a?`<b>На одну сторону ≈ ${fmt(Math.ceil(g*a/area))} г</b><br>${fmt(g)} г × ${fmt(a)} см² ÷ ${fmt(area)} см²<br>Вес образца × площадь полотна ÷ площадь образца. Расход на рельеф уже учтён.`:'Введите вес и оба размера образца. Значения должны быть больше нуля.'
}
function calc(){
let w=num('w'),h=num('h'),g=num('g'),v=num('v'),x=+(w*g/10).toFixed(10),y=+(h*v/10).toFixed(10),n=multiple()*Math.round(x/multiple()),m=Math.round(y)
let error=!w||!h?'Укажите ширину и высоту больше нуля.':['g','v'].some(k=>s[k]&&!num(k))?'Введите плотность числом больше нуля.':!g||!v?'':n<2||!m?'Для этого узора полотно слишком мало. Увеличьте размер.':n>500000||m>500000?'Слишком большое полотно. Проверьте размеры и плотность.':''
return {w,h,g,v,x,y,n,m,error,ok:!!(g&&v&&!error)}
}
function results(){
if(mode)return knitResults()
let {w,h,g,v,x,y,n,m,error,ok}=calc()
$('#results').innerHTML=`<div class="metrics">${['Петель в ряду','Воздушных петель в цепочке','Рядов в высоту'].map((t,i)=>`<div class="metric">${icon(['stitches','chain','rows'][i])}${t}<strong>${ok?fmt([n,n+2,m][i]):'—'}</strong></div>`).join('')}</div>`+
(ok?`<details open><summary>Как получились числа${icon('down',18)}</summary><p>Петли · ${fmt(w)} × ${fmt(g)} ÷ 10 = ${fmt(x)} → <b>${n}</b> (ближайшее кратное 3)</p><p>Цепочка · ${n} + 2 = <b>${n+2}</b></p><p>Ряды · ${fmt(h)} × ${fmt(v)} ÷ 10 = ${fmt(y)} → <b>${m}</b> (до целого)</p></details>`+next('Перейти к урокам','s.sample=false;go(1)'):error?`<p class="warn">${error}</p>`:`<p class="small">Введите плотность вязания для расчёта. Если ещё не знаете её, свяжите образец.</p>`+next(s.test.done?'Измерить образец':s.test.r||s.test.i?'Продолжить образец':'Связать образец',s.test.done?'measure()':'sampleInfo()'))
}
function sampleInfo(){
if(mode)return knitSample()
popup('Образец и плотность',`<p>Плотность — сколько петель по ширине и рядов по высоте помещается в 10 см. Возьмите ту же пряжу и крючок, что и для изделия.</p>
<ol><li>Наберите 14 воздушных петель. В ряду получится 12 столбиков.</li><li>Свяжите ряды 1–3. Повторите ряды 2 и 3 ещё два раза. Всего 7 рядов.</li><li>Разложите образец, не растягивая. Приложите линейку и посчитайте петли и ряды на 10 см. Впишите оба числа на экране «Форма».</li></ol>
${btn('Образец меньше 10 см','measure()','link')}
${next(s.test.done?'К замерам':'Вязать по шагам',s.test.done?'measure()':'s.sample=true;go(2)')}`)
}
function measure(){
popup('Размер всего образца',`<p>Измерьте ширину ${mode?"16 петель":"12 столбиков"} и высоту ${sampleSize()[1]} рядов в сантиметрах. Для каждой стороны разделим количество на длину и умножим на 10.</p>
<div class="grid">${input('mw','Ширина, см','см')}${input('mh','Высота, см','см')}</div><p id="err" class="warn"></p>${next('Подставить плотность','applyGauge()')}${btn('Я посчитала на 10 см',"go(0);document.getElementById('g').focus()",'link')}`)
}
function applyGauge(){
if(!num('mw')||!num('mh'))return $('#err').textContent='Нужны оба размера больше нуля.'
s.sw=s.mw;s.sh=s.mh;s.g=String(+(sampleSize()[0]*10/num('mw')).toFixed(6));s.v=String(+(sampleSize()[1]*10/num('mh')).toFixed(6));s.sample=false;go(0);$('#results').scrollIntoView({block:'center'})
}
