let speed=1,playing=false,timer
function stopPlayer(){clearTimeout(timer);playing=false}
function arrow(d){
return `<defs><marker id="arr" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" refX="10" refY="6" orient="auto"><path d="M1 1L11 6 1 11" stroke="#225a49" fill="none" stroke-width="2.3"/></marker></defs><path d="${d}" fill="none" stroke="#225a49" stroke-width="2.3" stroke-linecap="round" stroke-dasharray="5 5" marker-end="url(#arr)"/>`
}
function showFrame(){
if(innerWidth<=780){
let rect=$('.lesson .tool')?.getBoundingClientRect()
if(rect&&rect.bottom>innerHeight-80)window.scrollBy(0,Math.min(rect.bottom+86-innerHeight,$('.stage').getBoundingClientRect().top))
}
}
function watchIntro(){
s.lesson=0;s.frame=0;wrong=side=false;go(1);togglePlay();showFrame()
}
function selectLesson(l,f=0){stopPlayer();s.lesson=l;s.frame=f;wrong=false;side=false;save();lesson();showFrame()}
function stepLesson(d){stopPlayer();s.frame+=d;wrong=false;save();lesson();showFrame()}
function togglePlay(){
if(playing){stopPlayer();setPlayback();return}
wrong=false;playing=true
if(s.frame===stepsNow().length-1)s.frame=0
lesson();showFrame()
}
function stepsNow(){return (mode?knitSteps:frames)[s.lesson]}
function setPlayback(){
clearTimeout(timer)
let button=$('#play')
if(!button)return
button.innerHTML=icon(playing?'pause':'play',18)+(playing?'Пауза':'Смотреть')
if(playing)timer=setTimeout(()=>{
if(!playing||s.page!==1)return
if(s.frame<stepsNow().length-1){s.frame++;save();lesson()}
else{stopPlayer();setPlayback()}
},Math.max(3400,stepsNow()[s.frame][1].length*48)/speed)
}
function setSpeed(){
speed=speed===1?.5:speed===.5?1.5:1
lesson()
}
function viewAngle(i){stopPlayer();side=i===1;wrong=i===2;lesson();showFrame()}
function lesson(){
let l=s.lesson,f=s.frame,steps=stepsNow(),rl=!mode&&l===2,turn=!mode&&l===3,last=f===steps.length-1,final=l===3
if(!rl)side=wrong=false
let labels=mode?knitShort:short,caption=mode?knitNames[l]:turn?names[l]:names[l]+' ('+short[l]+')'
let stage=mode?knitScene(l,f):diagram(l,f)
let label=wrong?'Ошибка':rl?'Ножка':turn?turnLegend[f]:mode&&l===3?'Дальняя петля':'Петля'
let view=`<div class="stage">${stage}${btn(icon('expand',20),'openZoom()','magnify','aria-label="Увеличить движение"')}</div>`
main.innerHTML=title(1,mode===SWEATER?'Приёмы':'Как вязать')+`<div class="cols lesson"><div class="card stack">
<div class="tabs lessonsList">${labels.map((t,i)=>btn(t,'selectLesson('+i+')',i===l?'on':'','aria-pressed="'+(i===l)+'"')).join('')}</div>
<h2>${caption}</h2>
${rl?`<div class="tabs">${['Спереди','Сбоку','Ошибка'].map((t,i)=>btn(t,'viewAngle('+i+')',(wrong?2:side?1:0)===i?'on':'')).join('')}</div>`:''}
${view}
<div class="legend"><span><i class="dot" style="background:${coral}"></i>Рабочая нить</span><span><i class="dot" style="background:${wrong?red:teal}"></i>${label}</span></div>
${wrong?'':`<div class="player">${btn('','togglePlay()','play','id="play"')}<input type="range" min="0" max="${steps.length-1}" value="${f}" aria-label="Кадр" onchange="stepLesson(+this.value-s.frame)">${btn(String(speed).replace('.',',')+'×','setSpeed()','rate','aria-label="Изменить скорость"')}</div>`}
</div>
<div class="stack"><div class="card stack script"><div class="between"><span class="pill">${wrong?'Частая ошибка':`Кадр ${f+1} из ${steps.length}`}</span>${btn(icon('repeat',18)+'Повторить','selectLesson('+l+')','link')}</div>
<h3>${wrong?'Крючок вошёл в верх петли':steps[f][0]}</h3><p class="steptext">${wrong?'Так получится обычный столбик. Выньте крючок и обведите им ножку справа налево. Обе дужки наверху остаются свободными.':steps[f][1]}</p>
${wrong?next('Посмотреть обхват','selectLesson(2,3)'):`<div class="tool">${btn(icon('back',18)+'Назад','stepLesson(-1)','outline',!f?'disabled':'')}${next(last?(final?'К вязанию':'Следующий урок'):'Дальше',last?(final?'go(2)':'selectLesson('+(l+1)+')'):'stepLesson(1)')}</div>`}
</div>${mineReturn()}${mode===SWEATER?btn('К вязанию по шагам','go(2)','link'):btn(s.sample?'Вернуться к образцу':calc().ok?'К вязанию по рядам':'Связать образец',s.sample||calc().ok?'go(2)':'sampleInfo()','link')}
${rl?tip('В пушистой пряже ножку трудно увидеть. Нащупайте её пальцами и слегка раздвиньте соседние столбики.'):turn?tip('Пересчитывайте петли в конце каждого ряда. Стало меньше — пропущен верх подъёма. Стало больше — лишний столбик попал в первую петлю под подъёмом.','Если счёт не сходится'):mode?tip('Смотрите на место скрещивания кончиков. Если спица попала между волокнами, выньте её и подхватите петлю целиком.','Не расщепляйте нить'):''}
</div></div>${mode===SWEATER?swLearnExtra():''}`
hydrateWool(main);setPlayback()
}

function openZoom(){
stopPlayer();setPlayback()
dialog.classList.add('zoom')
dialog.onclose=()=>{dialog.classList.remove('zoom');dialog.onclose=null;if(s.page===1)lesson()}
zoomStep(0)
}
function zoomStep(delta){
s.frame+=delta;save()
let l=s.lesson,f=s.frame,total=stepsNow().length
popup(wrong?'Ошибка':stepsNow()[f][0],`<div class="stage enlarged">${mode?knitScene(l,f):diagram(l,f)}</div>
<p>${wrong?'Крючок вошёл в верхние дужки. Нужно провести его за ножкой.':stepsNow()[f][1]}</p>
${wrong?'':`<div class="between">${btn('Назад','zoomStep(-1)','outline',f?'':'disabled')}${btn(icon('repeat',17)+(f+1)+' / '+total,'zoomStep(0)','link','aria-label="Повторить движение"')}${btn(f===total-1?'Готово':'Дальше',f===total-1?'dialog.close()':'zoomStep(1)','watch')}</div>`}`)
if(!wrong&&!side&&!(l===3&&!mode))dialog.querySelector(".draw").setAttribute("viewBox",mode?"78 18 218 208":l===0?"45 22 218 208":"58 19 218 208")
hydrateWool(dialog)
}
