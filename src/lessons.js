const names=['Воздушная петля','Столбик с накидом','Рельефный лицевой столбик с накидом','Поворот ряда'],short=['ВП','ССН','РЛС','Поворот']
const frames=[
[['Скрестите нити','Оставьте конец длиной 15 см. Сложите нить кольцом, короткий конец положите поверх длинного. Нить, которая идёт к клубку, называется рабочей.'],
['Вытяните петлю','Подложите рабочую нить под кольцо и вытяните её середину через кольцо пальцами. Получилась маленькая петля.'],
['Наденьте на крючок','Введите кончик крючка в маленькую петлю. Потяните за концы, чтобы узел затянулся. Петля должна двигаться по крючку свободно.'],
['Подготовьте петлю','На крючке одна петля. Нить, которая идёт от клубка, называется рабочей. Держите её на указательном пальце левой руки.'],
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
['Провяжите две петли','Протяните нить через последние две петли. Осталась одна. Обхваченная ножка выступает к вам — это и есть рельеф.']],
[['Довяжите ряд до края','Последний столбик ряда готов. На крючке одна петля. Крючок стоит у левого края полотна.'],
['Поверните полотно','Переверните работу, как страницу книги. Крючок остаётся в петле. Последний столбик теперь у правого края, и новый ряд снова пойдёт справа налево.'],
['Свяжите три петли подъёма','Три воздушные петли поднимают крючок на высоту нового ряда. В счёте петель они заменяют первый столбик.'],
['Пропустите первую петлю','Подъём растёт из первой петли ряда, поэтому она уже занята. Следующий столбик вяжите во вторую петлю. Столбик с накидом — под её дужки, рельефный — вокруг её ножки.'],
['Закончите в верх подъёма','На левом краю вместо столбика стоит подъём прошлого ряда. Последний столбик вяжите в его верхнюю, третью петлю. Она похожа на звено цепочки, поэтому её легко пропустить.']]
]
const turnLegend=['Последний столбик','Последний столбик','Подъём','Вторая петля','Верх подъёма']
// Three chain links stacked up from a stitch top; hi marks one link.
function liftChain(x,top,c=base,hi=-1){
let out=''
for(let q=0;q<3;q++)out+=yarn(`M${x} ${top+69-q*23}q-14-11 0-23 14 12 0 23`,q===hi?teal:c,10)
return out
}
function hookLoop(x,y,c=coral){
let a=x+43
return [yarn(`M${a-8} ${y+17}Q${a-12} ${y-27} ${a+6} ${y-10}L${a+19} ${y+24}`,c),yarn(`M${a+5} ${y-10}Q${a-14} ${y-2} ${a+3} ${y+19}`,c)]
}
// The edges of a row: turn, turning chain, first and last stitch.
function turnScene(f){
let body='',left=!f||f===4
if(left){
// Left edge of the fabric. The row has just been worked right to left.
body+=yarn('M118 205Q236 196 372 201',base,17)
for(let a of [216,288,360])body+=post(a)+topLoop(a)
if(f===4)body+=liftChain(146,127,base,2)
else body+=post(144,teal)+topLoop(144,teal)
}else{
// The same edge after the turn. It is on the right now.
body+=yarn('M-12 206Q104 195 246 204',base,17)
for(let a of [0,72,144,216])body+=post(a,f===1&&a===216||f===3&&a===144?teal:base)+topLoop(a,f===1&&a===216||f===3&&a===144?teal:f===3&&a===216?red:base)
}
if(f===0){
let [back,front]=hookLoop(96,80)
body+=yarn('M-5 38Q46 25 139 72',coral,11)+yarn('M142 99Q150 110 146 122',coral)+back+hook(96,80,34,6)+front
}
if(f===1){
let [back,front]=hookLoop(168,80)
body+=yarn('M-5 38Q80 22 211 72',coral,11)+yarn('M214 99Q222 110 218 122',coral)+back+hook(168,80)+front+arrow('M92 62Q180 8 268 62')
}
if(f===2||f===3){
let [back,front]=hookLoop(175,32),rise=f===2?48:0
body+=yarn('M-5 60Q90 14 218 24',coral,11,f===2?'M-5 38Q80 22 211 72':'')+liftChain(218,55,f===2?teal:base)+`<g>${move(0,rise)}${back}</g>`+hook(175,32,0,rise)+`<g>${move(0,rise)}${front}</g>`
if(f===3)body+='<path d="M236 108l22 22m0-22-22 22" stroke="#b83429" stroke-width="6" stroke-linecap="round"/>'+arrow('M168 52Q136 66 143 104')
}
if(f===4){
let [back,front]=hookLoop(176,86)
body+=yarn('M-5 38Q70 30 219 78',coral,11)+back+hook(176,86,46,-22)+front+arrow('M170 98Q150 102 148 122')
}
return `<svg class="draw" role="img" aria-label="${frames[3][f][0]}" viewBox="0 0 360 235">${defs}${body}</svg>`
}
let side=false,wrong=false
const teal='#168370',coral='#e77841',base='#a9bbac',red='#c64c3c'
function yarn(d,c=base,w=11,from=''){
return d.split(/(?=M)/).map((line,i)=>woolPath(line,c,w,from.split(/(?=M)/)[i]||'')).join('')
}
function post(x,c=base){
return yarn(`M${x-8} 201q-12-14 6-35t-7-35M${x+6} 201q14-17-2-35t7-35`,c,13)+yarn(`M${x-11} 181l22-18m-22-3 22-17`,c,11)
}
function topLoop(x,c=base){return yarn(`M${x+30} 124q-31-14-64 0 28 24 64 0`,c,10)}
function move(dx,dy){
return matchMedia('(prefers-reduced-motion: reduce)').matches?'':`<animateTransform attributeName="transform" type="translate" from="${dx} ${dy}" to="0 0" dur="${.92/speed}s" keySplines=".42 0 .58 1" calcMode="spline" fill="freeze"/>`
}
function hook(x,y,dx=0,dy=0){
return `<g>${move(dx,dy)}<g transform="translate(${x} ${y})"><path fill="url(#metal)" stroke="#986235" stroke-width="1.4" d="M20 -3C14 -16 3 -13 0 -5Q-4 5 8 8L168 8Q178 9 193 12H365V-12H193Q177-9 168-8L32-6Q26-6 17 0L12 1Q9-3 20-3Z"/><path d="M39-4H158" stroke="#ffefbe" stroke-width="2"/><path fill="url(#wood)" d="M182-12H371V12H182C166 12 166-12 182-12Z"/></g></g>`
}
const defs='<defs><linearGradient id="wood" x2="0" y2="1"><stop stop-color="#8d4d1e"/><stop offset=".17" stop-color="#d49452"/><stop offset=".35" stop-color="#ffda9a"/><stop offset=".62" stop-color="#d28a44"/><stop offset=".88" stop-color="#a65d25"/><stop offset="1" stop-color="#6c3919"/></linearGradient><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#8a5524"/><stop offset=".29" stop-color="#ffefb6"/><stop offset=".7" stop-color="#e3ad61"/><stop offset="1" stop-color="#805025"/></linearGradient></defs>'
function startLoop(f){
let tail=yarn('M330 221Q236 217 178 168Q41 71 122 43C228 6 280 139 147 171',teal,15)
let strand=yarn(f?'M-5 147Q82 194 149 168C183 152 111 60 182 72Q231 79 164 177':'M-5 147Q82 194 149 168',coral,14,f===1?'M-5 147Q82 194 149 168C161 165 156 157 166 155Q176 154 164 177':'')
let art=f===2?yarn('M-8 36Q100 40 178 71Q212 88 170 152',coral,14)+hook(107,86,85,0)+yarn('M176 70Q131 96 168 146Q187 168 282 201',teal,14)+yarn('M157 147q9 11 23-5',teal,14):tail+strand+yarn('M137 180L179 154',teal,14)
return `<svg class="draw" role="img" aria-label="${frames[0][f][0]}" viewBox="0 0 360 235">${defs}${art}</svg>`
}
function diagram(l,f){
if(l===3)return turnScene(f)
if(!l&&f<3)return startLoop(f)
let frameNumber=f
if(!l)f-=3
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
let end=f<2?166:f===2?161:145
for(let a=0;a<(f===3?3:f===2?1:0);a++)body+=yarn(`M${end-a*34} ${147+a*18}q-17-14-37 22 36 1 37-22`,a===0&&f<2?teal:base,10)
if(f<2)body+=yarn('M166 146Q145 164 269 212',teal,11)+yarn('M156 143q13 10 19-6',teal,12)
if(f>=2)body+=yarn(`M${end} 148Q151 102 200 88Q199 138 ${end} 148`,coral,11)
}
let count=vp||t===9?1:t===5||t===6?3:2
let sx=vp?x+39:wrap?212:x+43
let point=caught?x+13:sx
let offset=vp?[[0,0],[25,6],[-45,7],[-35,8]][f]:[[0,10],[0,-96],[43,0],[rl?46:43,rl?0:-51],[8,0],[rl?-43:-15,rl?113:47],[15,2],[-33,0],[16,0],[-33,0]][t]
let thread='M-5 38 Q46 25 '+point+' '+(y-8)
let slide=wrap&&t>1?0:offset[0]
let previous='M-5 38 Q46 25 '+(caught?sx+slide:point+slide)+' '+(y-8+offset[1])
const follow=(art,dx=slide,dy=offset[1])=>`<g>${move(dx,dy)}${art}</g>`
if(!wrong&&!side&&wrap)body+=arrow(t<3?"M252 100Q219 77 165 99":"M185 96Q130 69 89 102")
body+=yarn(thread,coral,11,previous)
for(let i=0;i<count;i++){
let a=sx+27*i
body+=follow(yarn(`M${a-8} ${y+17}Q${a-12} ${y-27} ${a+6} ${y-10}L${a+19} ${y+24}`,vp&&f<2?teal:coral))
}

body+=hook(x,y,...offset)
for(let i=0;i<count;i++){
let a=sx+i*27
body+=follow(yarn(`M${a+5} ${y-10}Q${a-14} ${y-2} ${a+3} ${y+19}${vp?'L'+(f<2?166:197)+' '+(f<2?146:93):''}`,vp&&f<2?teal:coral))
}
if(caught)body+=follow(yarn(`M${x+15} ${y-9}q-6 17 10 18`,coral,9),offset[0])
if(wrap)body+=post(144,teal)
if(wrong||!rl&&!vp&&[3,4].includes(t))body+=yarn('M115 124q25 23 57 0',wrong?red:teal,10)
if(wrong)body+='<path d="M278 45l28 28m0-28-28 28" stroke="#b83429" stroke-width="7" stroke-linecap="round"/>'
if(side&&rl&&!wrong){
let behind=t===2||t===3||t===4
// Oblique view. The straight shaft passes behind the raised post.
let z=[156,150,104,65,65,97,87,116,105,134][t],a=t>=1&&t<=4?155:y
body=`<text x="14" y="23" fill="#68665c" font-size="14">Изнанка</text><text x="232" y="23" fill="#68665c" font-size="14">К вам</text>
<path d="M88 18H220m-10-6 10 6-10 6" stroke="#988d7c" stroke-width="1.6" fill="none"/>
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
return `<svg class="draw" role="img" aria-label="${wrong?'Ошибка ввода':frames[l][frameNumber][0]}" viewBox="0 0 360 235">${defs}${body}</svg>`
}
const joinSteps=[
['Сложите две детали','Подготовьте переднюю и заднюю части одинакового размера. Сложите их изнанкой внутрь — гладкие стороны смотрят друг на друга, а вафельные ячейки наружу. Совместите углы.'],
['Соедините три стороны','Введите крючок под крайние петли обеих деталей. Захватите нить, вытяните петлю, снова захватите нить и протяните через обе петли на крючке. Это столбик без накида. Повторяйте вдоль трёх сторон.'],
['Вставьте подушку','Оставьте четвёртую сторону открытой. Аккуратно вставьте подушку и расправьте уголки чехла. Если выбрали молнию, удобнее вшить её до этого шага.'],
['Закройте край','Соедините четвёртую сторону столбиками без накида. Обрежьте нить с запасом, протяните конец через последнюю петлю и спрячьте его между столбиками. Для съёмного чехла используйте молнию или пуговицы с петельками.']
]
function panel(x,y,c){
return `<g transform="translate(${x} ${y})"><rect width="158" height="134" rx="14" fill="${c}" stroke="#32695b" stroke-width="3"/><foreignObject width="158" height="134"><div xmlns="http://www.w3.org/1999/xhtml" class="texture photo${mode}"></div></foreignObject></g>`
}
function assembleSvg(j){
let y=j===2?89:55
return `<svg viewBox="0 0 360 250" class="draw" role="img" aria-label="${joinSteps[j][0]}">${defs}
<defs><pattern id="waffle" width="24" height="24" patternUnits="userSpaceOnUse"><rect x="3" y="3" width="18" height="18" rx="5" fill="#265e5635" stroke="#e4f5d695" stroke-width="4"/><path d="M5 18V7q0-2 3-2h9" fill="none" stroke="#215c494d" stroke-width="3"/></pattern></defs>
${panel(j?103:122,j?y-5:28,'#649681')}
${j===2?`<g>${move(0,-18)}<path d="M111 23Q178 39 248 23Q235 84 249 153Q180 142 111 153Q125 80 111 23Z" fill="#fffdf8" stroke="#baae99" stroke-width="2"/><path d="M120 32Q180 46 239 32" stroke="#daceba" fill="none" stroke-dasharray="4 3"/></g>`:''}
${panel(j?101:69,j?y:88,'#71ad96')}
${j?`<path d="M101 ${y+6}v114q0 14 14 14h130q14 0 14-14v-114${j===3?'q0-6-9-6H112q-11 0-11 6':''}" stroke="#b25e36" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M101 ${y+6}v114q0 14 14 14h130q14 0 14-14v-114${j===3?'q0-6-9-6H112q-11 0-11 6':''}" stroke="#fbb48a" stroke-dasharray="3 6" stroke-width="10" stroke-linecap="round" fill="none"/>`:''}
${j===0?'<path d="M53 150Q15 31 95 50m-17-15 17 15-21 8M297 72q36 127-42 105m15 18-15-18 20-7" fill="none" stroke="#c36539" stroke-width="4" stroke-linecap="round"/>':j===1?`<g transform="rotate(-32 249 64) scale(.99)">${mode?'<path d="M243 69L338 67Q353 70 338 72Z" fill="#a5a5a0" stroke="#595955"/><ellipse cx="334" cy="69.5" rx="6" ry="1.2" fill="#fff"/>':hook(248,69,20,2)}</g>${yarn(mode?'M259 68Q255 16 315 24T342 121':'M259 68Q242 42 273 64T334 109',coral,6)}`:j===2?'<path d="M180 44v33m-11-11 11 11 11-11" fill="none" stroke="#cc6e42" stroke-width="4" stroke-linecap="round"/>':'<path d="M277 47l10 10 24-28" stroke="#276655" stroke-width="5" stroke-linecap="round" fill="none"/>'}</svg>`
}
function assembly(){
let j=s.assembly,steps=mode?knitJoin:joinSteps
main.innerHTML=title(3,'Сборка чехла')+`<div class="cols"><div class="card">${assembleSvg(j)}</div><div class="stack"><div class="card stack"><div class="between"><span class="pill">Шаг ${j+1} из 4</span>${btn(icon('repeat',18)+'Повторить','joinStep(0)','link')}</div><h2>${steps[j][0]}</h2><p class="steptext">${steps[j][1]}</p><div class="tool">${btn(icon('back',18)+'Назад','joinStep('+(j-1)+')','outline',j?'':'disabled')}${next(j===3?'Готово':'Дальше',j===3?'complete()':'joinStep('+(j+1)+')')}</div></div>${j<2?tip('Петли по краям могут не совпасть, особенно если вторая сторона связана другим узором. Сколите углы и середины сторон маркерами или булавками и распределяйте стежки равномерно между ними.','Если детали разные'):''}</div></div>`
hydrateWool(main)
}
function joinStep(j){s.assembly=j;save();assembly()}
function complete(){popup('Чехол готов!',`<p>Проверьте углы и спрячьте оставшиеся кончики нитей.</p>${next('К форме','go(0)')}`)}
