const names=['Воздушная петля','Столбик с накидом','Рельефный лицевой столбик с накидом'],short=['ВП','ССН','РЛС']
const frames=[
[['Подготовьте петлю','На крючке одна петля. Нить, которая идёт от клубка, называется рабочей. Держите её на указательном пальце левой руки.'],
['Захватите нить','Подведите крючок под рабочую нить и поверните его выемкой к нити.'],
['Протяните нить','Проведите захваченную нить через петлю на крючке. Получилась одна воздушная петля. На крючке снова одна петля.'],
['Продолжайте цепочку','Повторяйте захват и протягивание. Считайте звенья цепочки. Петлю на крючке не считайте.']],
[['Сделайте накид','Накид — это один оборот рабочей нити вокруг крючка. Подведите крючок под нить и уложите её на стержень.'],
['Введите крючок','В первом ряду введите его в нужное звено цепочки. В следующих рядах подведите под обе дужки — две нити в форме буквы V наверху столбика.'],
['Захватите нить','Подцепите рабочую нить выемкой крючка.'],
['Вытяните петлю','Проведите нить обратно через место ввода. Теперь на крючке три петли.'],
['Снова захватите нить','Поверните выемку крючка к рабочей нити и подцепите её.'],
['Провяжите две петли','Протяните нить только через две ближайшие к кончику петли. Останется две петли.'],
['Ещё раз захватите нить','Подцепите рабочую нить крючком.'],
['Провяжите последние две','Протяните нить через обе петли. Столбик готов, на крючке одна петля.']],
[['Сделайте накид','Оберните рабочую нить вокруг крючка один раз. Найдите ножку — вертикальную часть столбика прошлого ряда под верхними петельками.'],
['Войдите справа','Введите кончик спереди назад в промежуток справа от выделенной ножки. Верхние петельки оставьте свободными.'],
['Проведите за ножкой','Продвиньте крючок влево за столбиком. Ножка лежит перед стержнем крючка.'],
['Выведите слева','Верните кончик на лицевую сторону слева от ножки. Лицевая сторона здесь — та, которую вы видите. Ножка лежит на крючке.'],
['Захватите нить','Подцепите рабочую нить. Кончик крючка всё ещё слева от ножки.'],
['Вытяните петлю повыше','Вернитесь под ножкой вправо и вытяните петлю чуть выше обычного. На крючке три петли.'],
['Захватите нить','Подведите крючок под рабочую нить и захватите её.'],
['Провяжите две петли','Протяните нить через две ближайшие к кончику петли. На крючке осталось две.'],
['Ещё раз захватите нить','Подцепите рабочую нить, как для обычного столбика с накидом.'],
['Провяжите две петли','Протяните нить через последние две петли. Осталась одна. Обхваченная ножка выступает к вам — это и есть рельеф.']]
]
let side=false,wrong=false
const teal='#23836c',coral='#da7045',base='#a3b9ad',red='#c64c3c'
function yarn(d,c=base,w=11){
return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#423829" stroke-opacity=".18" stroke-width="${w+2}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/><path d="${d}" stroke="#fff" opacity=".31" stroke-width="${w*.33}" stroke-dasharray="5 3" transform="translate(0 -1.6)"/></g>`
}
function post(x,c=base){
return yarn(`M${x-8} 201q-12-14 6-35t-7-35M${x+6} 201q14-17-2-35t7-35`,c,13)+yarn(`M${x-11} 181l22-18m-22-3 22-17`,c,11)
}
function topLoop(x,c=base){return yarn(`M${x+30} 124q-31-14-64 0 28 24 64 0`,c,10)}
function move(dx,dy){
return matchMedia('(prefers-reduced-motion: reduce)').matches?'':`<animateTransform attributeName="transform" type="translate" from="${dx} ${dy}" to="0 0" dur=".76s" keySplines=".25 0 .25 1" calcMode="spline" fill="freeze"/>`
}
function hook(x,y,dx=0,dy=0){
return `<g>${move(dx,dy)}<g transform="translate(${x} ${y})"><path fill="url(#metal)" stroke="#986235" stroke-width="1.4" d="M16 -4Q9 -17 2 -7Q-6 5 8 8L168 8Q178 9 193 12H365V-12H193Q177-9 168-8L32-6Q26-6 17 0L10 1Q7-3 16-4Z"/><path d="M39-4H158" stroke="#ffefbe" stroke-width="2"/></g></g>`
}
const defs='<defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#cca061"/><stop offset=".29" stop-color="#ffe1a3"/><stop offset=".7" stop-color="#e3ad61"/><stop offset="1" stop-color="#ad7238"/></linearGradient></defs>'
function diagram(l,f){
let rl=l===2,vp=l===0,t=rl?f:f<1?0:f+2
let x=[162,181,138,91,91,134,120,156,143,180][t],y=[69,166,166,166,166,rl?53:73,rl?53:73,66,66,72][t]
if(!rl&&t===3||!rl&&t===4){x=119;y=120}
if(vp){x=[143,112,172,173][f];y=[75,74,67,57][f]}
if(wrong){x=105;y=120}
let caught=vp?f===1:[4,6,8].includes(t)&&!wrong
let wrap=rl&&t>=1&&t<=4&&!wrong
let body=''
if(!vp){
body+=yarn('M-10 207Q70 191 148 205T370 201',base,17)
for(let a of [0,72,144,216,288,360]){
if(!wrap||a!==144)body+=post(a,a===144&&rl?teal:base)
body+=topLoop(a,a===144&&(!rl||wrong)?wrong?red:teal:base)
}
if(t>=5&&!wrong){
body+=yarn(rl?'M120 165Q143 197 170 160':'M143 115L151 139',teal)
body+=yarn(`M${rl?120:146} ${rl?166:125}Q132 97 ${x+35} ${y}M${rl?167:150} ${rl?165:126}Q173 108 ${x+56} ${y}`,coral)
if(t>6)body+=yarn('M145 114l47-25M158 128l29-18',coral)
if(t===9)body+=yarn('M175 91l52-14M196 97l24-20',coral)
}
}else{
let end=f<2?147:f===2?161:145
for(let a=0;a<(f===3?4:3);a++)body+=yarn(`M${end-a*34} ${147+a*18}q-17-14-37 22 36 1 37-22`,a===0&&f<2?teal:base,10)
if(f>=2)body+=yarn(`M${end} 148Q151 102 200 88Q199 138 ${end} 148`,coral,11)
}
let count=vp||t===9?1:t===5||t===6?3:2
let sx=vp?x+39:wrap?212:x+43
let point=caught?x+13:sx
let offset=vp?[[0,0],[25,6],[-45,7],[-35,8]][f]:[[0,10],[0,-54],[43,0],[rl?46:0,rl?0:-36],[8,0],[rl?39:0,60],[15,2],[-33,0],[16,0],[-33,0]][t]
let thread='M-5 38 Q46 25 '+point+' '+(y-8)
let previous='M-5 38 Q46 25 '+(point+offset[0]+(caught?42:0))+' '+(y-8+offset[1])
let animation=matchMedia('(prefers-reduced-motion: reduce)').matches?'':'<animate attributeName="d" from="'+previous+'" to="'+thread+'" dur=".76s" fill="freeze"/>'
body+=yarn(thread,coral).replaceAll('/>','>'+animation+'</path>')
for(let i=0;i<count;i++){
let a=sx+27*i
body+=yarn(`M${a-8} ${y+17}Q${a-12} ${y-27} ${a+6} ${y-10}L${a+19} ${y+24}`,vp&&f<2?teal:coral)
}

body+=hook(x,y,...offset)
for(let i=0;i<count;i++){
let a=sx+i*27
body+=yarn(`M${a+5} ${y-10}Q${a-14} ${y-2} ${a+3} ${y+19}${vp?'L'+(f<2?146:197)+' '+(f<2?146:93):''}`,vp&&f<2?teal:coral)
}
if(caught)body+=yarn(`M${x+15} ${y-9}q-6 17 10 18`,coral,9)
if(wrap)body+=post(144,teal)
if(wrong||!rl&&!vp&&[3,4].includes(t))body+=yarn('M115 124q25 23 57 0',wrong?red:teal,10)
if(wrong)body+='<path d="M278 45l28 28m0-28-28 28" stroke="#b83429" stroke-width="7" stroke-linecap="round"/>'
if(side&&rl&&!wrong){
let behind=t===2||t===3||t===4
// Oblique view. The straight shaft passes behind the raised post.
let z=[156,150,104,65,65,97,87,116,105,134][t],a=t>=1&&t<=4?155:y
body=`<text x="14" y="23" fill="#68665c" font-size="14">Изнанка</text><text x="281" y="23" fill="#68665c" font-size="14">К вам</text>
<path d="M104 18H248m-10-6 10 6-10 6" stroke="#988d7c" stroke-width="1.6" fill="none"/>
<path d="M56 111L242 160 242 219 56 170Z" fill="#d1dfd3"/>
<g transform="matrix(.76 .2 0 1 35 -31)">${post(78)}${post(220)}${topLoop(78)}${topLoop(220)}${yarn('M42 201H280',base,17)}</g>`
let leg=yarn('M150 200Q198 170 148 126M163 198Q210 165 162 126',teal,14)+yarn('M165 150l17-8M174 169l18-10M166 190l19-11',teal,10)+topLoop(155)
if(!behind)body+=leg
let sx=wrap?216:z+41
body+=yarn(`M-5 46Q68 30 ${caught?z+13:sx} ${a-8+(caught?0:(sx-z)*.14)}`,coral)
if(t>=5)body+=yarn(`M${sx} ${a}Q126 122 170 176Q212 189 ${sx+36} ${a}`,coral)
body+=`<g transform="rotate(8 ${z} ${a})">${hook(z,a,...offset)}`
for(let q=0;q<count;q++)body+=yarn(`M${sx+q*25} ${a-11}q-23 9-1 25`,coral)
if(caught)body+=yarn(`M${z+15} ${a-9}q-6 17 10 18`,coral,9)
body+='</g>'
if(behind)body+=leg
if(wrap)body+='<path d="M235 124Q183 85 108 121m5-13-5 13 15 3" stroke="#216352" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5" fill="none"/>'
}
return `<svg class="draw" role="img" aria-label="${wrong?'Ошибка ввода':frames[l][f][0]}" viewBox="0 0 360 235">${defs}${body}</svg>`
}
function showFrame(){
if(matchMedia('(max-width:780px)').matches){
let rect=$('.lesson .tool')?.getBoundingClientRect()
let gap=rect?rect.bottom+82-innerHeight:0
if(gap>0)window.scrollBy(0,gap)
}
}
function selectLesson(l,f=0){s.lesson=l;s.frame=f;wrong=false;side=false;save();lesson();showFrame()}
function stepLesson(d){s.frame+=d;wrong=false;save();lesson();showFrame()}
function lesson(){
let l=s.lesson,f=s.frame,steps=frames[l],rl=l===2,last=f===steps.length-1
if(!rl){side=false;wrong=false}
main.innerHTML=title(1,'Как вязать')+`<div class="cols lesson"><div class="card stack">
<div class="tabs">${short.map((t,i)=>btn(t,'selectLesson('+i+')',i===l?'on':'','aria-pressed="'+(i===l)+'"')).join('')}</div>
<h2>${names[l]} (${short[l]})</h2>
${rl?`<div class="tabs">${['Спереди','Сбоку','Ошибка'].map((t,i)=>btn(t,`side=${i===1};wrong=${i===2};lesson();showFrame()`,(wrong?2:side?1:0)===i?'on':'')).join('')}</div>`:''}
${diagram(l,f)}
<div class="legend"><span><i class="dot" style="background:${coral}"></i>Рабочая нить</span><span><i class="dot" style="background:${wrong?red:teal}"></i>${wrong?'Ошибка':rl?'Ножка':'Петля'}</span></div></div>
<div class="stack"><div class="card stack"><div class="between"><span class="pill">${wrong?'Частая ошибка':`Кадр ${f+1} из ${steps.length}`}</span>${btn(icon('repeat',18)+'Повторить','selectLesson('+l+')','link')}</div>
<h3>${wrong?'Крючок вошёл в верх петли':steps[f][0]}</h3><p class="steptext">${wrong?'Так получится обычный столбик. Выньте крючок и обведите им ножку справа налево. Обе дужки наверху остаются свободными.':steps[f][1]}</p>
${wrong?next('Посмотреть обхват','selectLesson(2,3)'):`<div class="tool">${btn(icon('back',18)+'Назад','stepLesson(-1)','outline',!f?'disabled':'')}${next(last?(rl?'К вязанию':'Следующий урок'):'Дальше',last?(rl?'go(2)':'selectLesson('+(l+1)+')'):'stepLesson(1)')}</div>`}
</div>${rl?tip('В пушистой пряже ножку трудно увидеть. Нащупайте её пальцами и слегка раздвиньте соседние столбики.'):''}
${btn(s.sample?'Вернуться к образцу':calc().ok?'К вязанию по рядам':'Связать образец',s.sample||calc().ok?'go(2)':'sampleInfo()','link')}</div></div>`
}
const joinSteps=[
['Сложите две детали','Подготовьте переднюю и заднюю части одинакового размера. Сложите их изнанкой внутрь — гладкие стороны смотрят друг на друга, а вафельные ячейки наружу. Совместите углы.'],
['Соедините три стороны','Введите крючок под крайние петли обеих деталей. Захватите нить, вытяните петлю, снова захватите нить и протяните через обе петли на крючке. Это столбик без накида. Повторяйте вдоль трёх сторон.'],
['Вставьте подушку','Оставьте четвёртую сторону открытой. Аккуратно вставьте подушку и расправьте уголки чехла. Если выбрали молнию, удобнее вшить её до этого шага.'],
['Закройте край','Соедините четвёртую сторону столбиками без накида. Обрежьте нить с запасом, протяните конец через последнюю петлю и спрячьте его между столбиками. Для съёмного чехла используйте молнию или пуговицы с петельками.']
]
function panel(x,y,c){
return `<g transform="translate(${x} ${y})"><rect width="158" height="134" rx="14" fill="${c}" stroke="#32695b" stroke-width="3"/><rect x="6" y="6" width="146" height="122" rx="10" fill="url(#waffle)" stroke="#d1e4d4" stroke-dasharray="3 2" stroke-width="4"/></g>`
}
function assembleSvg(j){
let y=j===2?89:55
return `<svg viewBox="0 0 360 250" class="draw" role="img" aria-label="${joinSteps[j][0]}">${defs}
<defs><pattern id="waffle" width="24" height="24" patternUnits="userSpaceOnUse"><rect x="3" y="3" width="18" height="18" rx="5" fill="#265e5635" stroke="#e4f5d695" stroke-width="4"/><path d="M5 18V7q0-2 3-2h9" fill="none" stroke="#215c494d" stroke-width="3"/></pattern></defs>
${panel(j?103:122,j?y-5:28,'#649681')}
${j===2?`<g>${move(0,-18)}<path d="M111 23Q178 39 248 23Q235 84 249 153Q180 142 111 153Q125 80 111 23Z" fill="#fffdf8" stroke="#baae99" stroke-width="2"/><path d="M120 32Q180 46 239 32" stroke="#daceba" fill="none" stroke-dasharray="4 3"/></g>`:''}
${panel(j?101:69,j?y:88,'#71ad96')}
${j?`<path d="M101 ${y+6}v114q0 14 14 14h130q14 0 14-14v-114${j===3?'q0-6-9-6H112q-11 0-11 6':''}" stroke="#b25e36" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M101 ${y+6}v114q0 14 14 14h130q14 0 14-14v-114${j===3?'q0-6-9-6H112q-11 0-11 6':''}" stroke="#fbb48a" stroke-dasharray="3 6" stroke-width="10" stroke-linecap="round" fill="none"/>`:''}
${j===0?'<path d="M53 150Q15 31 95 50m-17-15 17 15-21 8M297 72q36 127-42 105m15 18-15-18 20-7" fill="none" stroke="#c36539" stroke-width="4" stroke-linecap="round"/>':j===1?`<g transform="rotate(-32 249 64) scale(.99)">${hook(248,69,20,2)}</g>${yarn('M259 68Q242 42 273 64T334 109',coral,6)}`:j===2?'<path d="M180 44v33m-11-11 11 11 11-11" fill="none" stroke="#cc6e42" stroke-width="4" stroke-linecap="round"/>':'<path d="M277 47l10 10 24-28" stroke="#276655" stroke-width="5" stroke-linecap="round" fill="none"/>'}</svg>`
}
function assembly(){
let j=s.assembly
main.innerHTML=title(3,'Сборка чехла')+`<div class="cols"><div class="card">${assembleSvg(j)}</div><div class="card stack"><div class="between"><span class="pill">Шаг ${j+1} из 4</span>${btn(icon('repeat',18)+'Повторить','joinStep(0)','link')}</div><h2>${joinSteps[j][0]}</h2><p class="steptext">${joinSteps[j][1]}</p><div class="tool">${btn(icon('back',18)+'Назад','joinStep('+(j-1)+')','outline',j?'':'disabled')}${next(j===3?'Готово':'Дальше',j===3?'complete()':'joinStep('+(j+1)+')')}</div></div></div>`
}
function joinStep(j){s.assembly=j;save();assembly()}
function complete(){popup('Чехол готов!',`<p>Проверьте углы и спрячьте оставшиеся кончики нитей.</p>${next('К форме','go(0)')}`)}
