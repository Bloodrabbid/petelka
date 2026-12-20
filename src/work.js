function stitch(r,i,n){
if(!r)return 0
if(i===0&&r>1)return 0
if(i===n-1)return 1
return r===1?1:(r%2===0)===(i%3===1)?2:1
}
const state=()=>s.sample?s.test:s.piece
const dims=()=>s.sample?{n:sampleSize()[0],m:sampleSize()[1]}:calc()
function current(){
let {n,m}=dims(),p=state(),{r,i,lift=0}=p,max=r||mode?n:n+2,end=i===max
return {p,n,m,r,i,lift,max,end,kind:mode?knitKind(r,i):stitch(r,i,n)}
}
// Which lesson and frame explains the stitch at the current position.
function lessonFor(r,i,n){
if(mode)return [knitKind(r,i),0]
if(r>1&&!i)return [3,2]
if(r>1&&i===n-1)return [3,4]
return [stitch(r,i,n),0]
}
function shortAt(r,i,n){
if(mode)return ['набор','лицевая','изнаночная'][knitKind(r,i)]
let k=stitch(r,i,n)
return k?short[k]:'ВП'
}
// The next two stitches of the row, shown where the pattern alternates.
function upcoming(){
let {r,i,max,n}=current()
if(mode?!r||mode===2:r<2)return ''
let list=[]
for(let j=i+1;j<max&&list.length<2;j++)list.push(shortAt(r,j,n))
return 'Затем: '+(list.join(' · ')||'конец ряда')
}
// Position inside the repeated group of the pattern, as [current, total].
function repeatNow(){
let {r,i,n}=current(),mult=multiple()
if(mode)return r&&mult>1?[Math.floor(i/mult)+1,n/mult]:null
let total=n/3-1
if(r<2||!total||i<1||i>n-3)return null
return [Math.floor((i-1)/3)+1,total]
}
function mark(kind){
if(kind<0)return `<span class="mark done">${icon('check',24)}</span>`
if(mode)return `<span class="mark"><b class="glyph">${['○','│','─'][kind]}</b></span>`
return `<span class="mark${kind===2?' relief':''}">${symbol(kind,30)}</span>`
}
function work(){
let {p,n,m,r,i,lift,max,end,kind}=current()
if(!s.sample&&!calc().ok){
main.innerHTML=title(2,'Вяжу')+`<div class="card stack"><h2>Сначала определим плотность</h2><p>Для расчёта нужны петли и ряды в 10 см. Можно сразу ввести их на экране «Форма» или связать образец с подсказками.</p>${next(s.test.done?'Измерить образец':'Связать образец',s.test.done?'measure()':'sampleInfo()')}${btn('К настройкам','go(0)','link')}</div>`
return
}
const key=[n,m].join('-')
if(!s.sample&&p.key&&p.key!==key&&(r||i||p.done)){
let [oldN,oldM]=p.key.split('-').map(Number)
main.innerHTML=title(2,'Новый расчёт')+`<div class="card stack"><p>Раньше было ${loops(oldN)} × ${rowsWord(oldM)}. Теперь ${loops(n)} × ${rowsWord(m)}. Начать заново? Счётчик прежнего полотна обнулится.</p>${next('Начать новое полотно','s.piece=blank();go(2)')}${btn('Вернуться к настройкам','go(0)','link')}</div>`
return
}
p.key=key;save()
let finished=p.done?m:Math.max(0,r-1),height=s.sample?'':fmt(finished*10/num('v'))+' см',dir=r%2?'←':'→'
if(mode&&p.done&&!p.closed)return closeEdge(p,n,m)
if(p.done){
main.innerHTML=title(2,s.sample?'Образец готов':'Полотно готово')+`<div class="card stack"><h2>${icon('check')}${m} из ${m} рядов · ${loops(n)} в ряду</h2><p>${s.sample?'Разложите образец без натяжения. Посчитайте петли и ряды на 10 см или измерьте весь образец.':'Высота по плотности ≈ '+height+'. Для чехла нужна вторая деталь такого же размера. Если она уже связана, переходите к сборке.'}</p>${next(s.sample?'Измерить образец':'К сборке',s.sample?'measure()':'go(3)')}${btn('Вернуться к последнему ряду','state().done=false;go(2)','link')}${btn(s.sample?'Связать образец заново':'Начать вторую деталь','resetAsk()','outline')}</div>`;return
}
let now=!r?'Воздушная петля':!kind?`Петля подъёма ${lift+1} из 3`:kind===2?'РЛС вокруг ножки':r===1&&i===1?'ССН в 4-ю петлю от крючка':i===n-1&&r>1?'ССН в верх подъёма':'ССН в следующую петлю'
let explain=!r?'Каждая петля образует звено цепочки. Петлю на крючке не считаем.':!kind?'Три воздушные петли поднимут крючок до высоты нового ряда и заменят первый столбик.':kind===2?'Рельефный лицевой столбик с накидом. Обведите крючком ножку — вертикальную часть столбика прошлого ряда.':r===1?'Столбик с накидом. Три пропущенные петли уже учтены как первый столбик.':i===n-1?'Свяжите столбик с накидом в третью воздушную петлю подъёма прошлого ряда.':'Столбик с накидом под обе верхние нити следующей петли.'
if(mode){
now=['Наберите петлю','Лицевая петля','Изнаночная петля'][kind]
explain=['Наденьте петлю на левую спицу. Первую петлю из скользящего узла тоже считаем.','Нить за полотном. Введите спицу слева направо и вытяните новую петлю к себе.','Нить перед полотном. Введите спицу справа налево и вытяните петлю от себя.'][kind]
}
let help=s.sample&&s.test.r===0?btn('К форме','s.sample=false;go(0)','link'):btn(icon('repeat',17)+'Сначала','resetAsk()','link')
let rep=end?null:repeatNow(),then=end?'':upcoming(),[lessonId,lessonFrame]=lessonFor(r,i,n)
let check=widthCheck()
main.innerHTML=`<div class="between"><div class="title">${kick(2)}<h1>${s.sample?'Образец':patterns[mode]}</h1></div>${help}</div>
<div class="cols work"><div class="stack"><div class="card stack">
<div class="between"><h2>${!r?(mode?'Набор':'Цепочка'):`Ряд ${r} из ${m}`}</h2><span class="pill">${dir==='←'?'← Справа налево':'Слева направо →'}</span></div>
<div class="chart" tabindex="0" aria-label="Схема полотна. ${n} петель, ${m} рядов."><div style="position:relative"><canvas style="position:sticky;top:0;left:0"></canvas></div></div>
<div class="chartTools">${legend()}${btn(icon('expand',18),'reference()','outline','aria-label="Весь узор"')}</div>
<div class="between small"><b>Готово рядов · ${finished} из ${m}</b><span>${height}</span></div><progress value="${finished}" max="${m}"></progress>
</div>
<div class="card stack extra"><h3>${r?'Как вязать этот ряд':mode?'Набор петель':'Начальная цепочка'}</h3>${mode?knitInstructions(r,n):instructions(r,n)}
<details><summary>Проверка узора${icon('down',18)}</summary><p>${mode?'После каждого ряда на спице '+loops(n)+'. Вяжите по стрелкам снизу вверх. В чётных рядах показаны действия с изнанки.':'Пересчитайте верхушки столбиков вместе с подъёмом. В каждом ряду их '+n+', число кратно трём. Рельефные столбики ложатся над рельефными, обычные — над обычными. Через пару рядов появятся ячейки.'}</p>${mode?'':btn(icon('play',17)+'Урок «Поворот ряда»','learn(3)','link')}</details></div></div>
<div class="stack"><section class="card mint stack control"><div class="between"><b>${r?'Петель в ряду':mode?'Петель на спице':'Воздушных петель'}</b><strong class="big">${i} / ${max}</strong></div>
<progress value="${i}" max="${max}"></progress>
<div class="now" aria-live="polite"><span class="pill">${end?'Проверка':'Сейчас'}${rep?' · повтор '+rep[0]+' из '+rep[1]:''}</span><div class="focus">${mark(end?-1:kind)}<span>${end?(r?(r===m?'Проверьте последний ряд':'Пересчитайте петли и поверните'):mode?'Проверьте набор':'Пересчитайте цепочку'):now}</span></div>${then?`<div class="then">${then}</div>`:''}</div>
${next(end?r?'Ряд готов':mode?'Набор готов':'Цепочка готова':mode&&!r?'Петля набрана':'Петля связана',end?'finishRow()':'tick()')}
<p class="explain">${mode&&end?'На спице — '+loops(n)+'. '+(r===m?'Осталось закрыть край.':!r?'Возьмите спицу с набором в левую руку.':'Поверните полотно и поменяйте спицы местами.'):end?(r?'Вместе с первым столбиком должно быть '+n+'. '+(r<m?'Поверните полотно другой стороной к себе.':'Это последний ряд.'):'В цепочке — '+loops(max)+', не считая петли на крючке.'):explain}</p>
<div class="between">${btn(icon('undo',18)+'Отменить','undo()','link',!r&&!i?'disabled':'')}${end?'':btn(icon('book',19)+'Как вязать','learn('+lessonId+','+lessonFrame+')','link')}</div></section>
<div class="aux">${end?'<span></span>':btn(icon('check',17)+'Отметить весь ряд','fillCurrent()','link')}${wakeToggle()}</div>
${check||(mode?tip('Повернув работу, читайте следующую строку схемы по стрелке. Каждый знак уже показывает, как вязать на этой стороне.','Как читать схему'):tip(kind===2?'Нащупайте ножку пальцем. Введите крючок справа от неё и выведите слева.':'Если полотно стягивается, вытягивайте петли выше или возьмите крючок на размер больше.'))}
</div></div>`
drawChart()
}
// After the first rows the real width shows whether the gauge was right.
function widthCheck(){
let {p,r}=current()
if(s.sample||p.widthOk||r<3||r>6)return ''
return `<div class="tip check">${icon('ruler',25)}<div><b>Проверьте ширину</b>Разложите полотно, не растягивая, и приложите линейку. Должно быть около ${fmt(num('w'))} см.<div class="row">${btn(icon('check',17)+'Совпадает','widthOk()','outline')}${btn('Другая ширина','widthAsk()','link')}</div></div></div>`
}
function widthOk(){state().widthOk=true;s.real='';dialog.close();work()}
function widthAsk(){
popup('Ширина полотна',`<p>Измерьте ширину связанного полотна в сантиметрах. Не растягивайте его.</p>${input('real','Ширина сейчас, см',fmt(num('w')))}<div id="widthHint" class="stack" aria-live="polite"></div>`)
widthHint()
}
function widthHint(){
let el=$('#widthHint')
if(!el)return
let {n}=dims(),w=num('w'),real=num('real'),mult=multiple()
if(!real){el.innerHTML=s.real?'<p class="warn">Введите ширину числом больше нуля.</p>':'';return}
let need=Math.max(mult,mult*Math.round(w*n/real/mult)),diff=Math.abs(real-w)
el.innerHTML=need===n?`<p><b>Всё в порядке.</b> ${diff?'Расхождение '+fmt(diff)+' см меньше одного повтора узора.':'Ширина совпала с расчётом.'} Продолжайте вязать.</p>${next('Продолжить','widthOk()')}`
:`<p>Полотно ${real>w?'шире':'уже'} расчётного на ${fmt(diff)} см. Настоящая плотность — ${fmt(+(n*10/real).toFixed(1))} п. в 10 см.</p><p>Для ширины ${fmt(w)} см нужно <b>${loops(need)}</b> в ряду${mode?'':' и цепочка из '+(need+2)}. Сейчас в ряду ${n}.</p>${next('Пересчитать и начать заново','regauge()')}${btn('Оставить как есть','widthOk()','link')}`
}
function regauge(){
s.g=String(+(dims().n*10/num('real')).toFixed(3));s.real='';s.piece=blank();go(2)
}
function learn(l,f=0){s.lesson=l;s.frame=f;side=wrong=false;go(1);showFrame()}
function resetAsk(){popup('Начать заново?',`<p>Счётчик ${s.sample?'образца':'полотна'} обнулится. Настройки сохранятся.</p>${next('Обнулить счётчик',`s.${s.sample?'test':'piece'}=blank();go(2)`)}${btn('Отмена','dialog.close()','link')}`)}
function tick(){
let {p,r,i,lift,end}=current()
if(end)return
buzz(8);keepAwake()
if(!mode&&r>1&&!i&&lift<2)p.lift=lift+1
else{p.i++;p.lift=0}
work()
}
function undo(){
let {p,r,i,lift,n}=current()
if(p.beforeFill){[p.i,p.lift]=p.beforeFill;delete p.beforeFill}
else if(lift)p.lift--
else if(i>(!mode&&r===1?1:0)){p.i--;if(!mode&&r>1&&i===1)p.lift=2}
else if(r){p.r--;p.i=p.r||mode?n:n+2}
work()
}
function finishRow(){
let {r,m,p,end}=current()
if(!end)return
buzz([14,50,14])
delete p.beforeFill
if(r===m)p.done=true
else{p.r++;p.i=!mode&&p.r===1?1:0;p.lift=0}
go(2)
}
function instructions(r,n){
let rep=n/3-1
if(!r)return `<p>Наберите ${n+2} ${plural(n+2,['воздушную петлю','воздушные петли','воздушных петель'])} (ВП). Это ${loops(n)} узора и ещё 2. Отмечайте каждую петлю кнопкой.</p>`
if(r===1)return `<ol><li>Свяжите столбик с накидом (ССН) в четвёртую воздушную петлю от крючка. Три пропущенные петли считаются первым столбиком.</li><li>Далее по одному ССН в каждую петлю цепочки до конца. Поверните полотно.</li></ol>`
return `<p>Воздушная петля — ВП. Столбик с накидом — ССН. Рельефный лицевой столбик с накидом — РЛС.</p><ol><li>3 ВП подъёма заменяют первый столбик.</li>${rep?`<li><b>Повторите ${rep} ×</b><br>${r%2?'1 ССН в следующую петлю, затем по 1 РЛС вокруг каждой из двух следующих ножек.':'1 РЛС вокруг следующей ножки, затем по 1 ССН в две следующие петли.'} Останется две петли.</li>`:''}<li>${r%2?'По 1 ССН в предпоследнюю и последнюю петли.':'1 РЛС вокруг предпоследней ножки и 1 ССН в последнюю петлю (в верх подъёма).'} Поверните полотно.</li></ol><p class="small">Дальше чередуйте ряды 2 и 3 до нужной высоты.</p>`
}
function symbol(k,size=24){return `<svg width="${size*19/24}" height="${size}" viewBox="-10 -12 20 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none" aria-hidden="true">${k?'<path d="M-6-9H6M0-9V6M-4 0L4-5'+(k===2?'M0 6q-6 6-6-1t6 1':'V-5M0 6v4')+'"/>':'<ellipse rx="8" ry="4"/>'}</svg>`}
