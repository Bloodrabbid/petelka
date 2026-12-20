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
function work(){
let {p,n,m,r,i,lift,max,end,kind}=current()
if(!s.sample&&!calc().ok){
main.innerHTML=title(2,'Вяжу')+`<div class="card stack"><h2>Сначала определим плотность</h2><p>Для расчёта нужны петли и ряды в 10 см. Можно сразу ввести их на экране «Форма» или связать образец с подсказками.</p>${next(s.test.done?'Измерить образец':'Связать образец',s.test.done?'measure()':'sampleInfo()')}${btn('К настройкам','go(0)','link')}</div>`
return
}
const key=[n,m].join('-')
if(!s.sample&&p.key&&p.key!==key&&(r||i||p.done)){
main.innerHTML=title(2,'Новый расчёт')+`<div class="card stack"><p>Раньше было ${p.key.replace('-',' × ')}. Теперь ${n} петель × ${m} рядов. Начать заново? Счётчик прежнего полотна обнулится.</p>${next('Начать новое полотно','s.piece=blank();go(2)')}${btn('Вернуться к настройкам','go(0)','link')}</div>`
return
}
p.key=key;save()
let finished=p.done?m:Math.max(0,r-1),height=s.sample?'':fmt(finished*10/num('v'))+' см',dir=r%2===0&&r?'→':'←'
if(mode&&p.done&&!p.closed)return closeEdge(p,n,m)
if(p.done){
main.innerHTML=title(2,s.sample?'Образец готов':'Полотно готово')+`<div class="card stack"><h2>${icon('check')}${m} из ${m} рядов · ${n} петель в ряду</h2><p>${s.sample?'Разложите образец без натяжения. Посчитайте петли и ряды на 10 см или измерьте весь образец.':'Высота по плотности ≈ '+height+'. Для чехла нужна ещё одна такая же деталь.'}</p>${next(s.sample?'Измерить образец':'К сборке',s.sample?'measure()':'go(3)')}${btn('Вернуться к последнему ряду','state().done=false;go(2)','link')}${btn(s.sample?'Связать образец заново':'Начать вторую деталь','resetAsk()','outline')}</div>`;return
}
let now=!r?'Воздушная петля':!kind?`Петля подъёма ${lift+1} из 3`:kind===2?'РЛС вокруг ножки':r===1&&i===1?'ССН в 4-ю петлю от крючка':i===n-1&&r>1?'ССН в верх подъёма':'ССН в следующую петлю'
let explain=!r?'Каждая петля образует звено цепочки. Петлю на крючке не считаем.':!kind?'Три воздушные петли поднимут крючок до высоты нового ряда и заменят первый столбик.':kind===2?'Рельефный лицевой столбик с накидом. Обведите крючком ножку — вертикальную часть столбика прошлого ряда.':r===1?'Столбик с накидом. Три пропущенные петли уже учтены как первый столбик.':i===n-1?'Свяжите столбик с накидом в третью воздушную петлю подъёма прошлого ряда.':'Столбик с накидом под обе верхние нити следующей петли.'
if(mode){
now=['Наберите петлю','Лицевая петля','Изнаночная петля'][kind]
explain=['Наденьте петлю на левую спицу. Первую петлю из скользящего узла тоже считаем.','Нить за полотном. Введите спицу слева направо и вытяните новую петлю к себе.','Нить перед полотном. Введите спицу справа налево и вытяните петлю от себя.'][kind]
}
let help=s.sample&&s.test.r===0?btn('К форме','s.sample=false;go(0)','link'):btn(icon('repeat',17)+'Сначала','resetAsk()','link')
main.innerHTML=`<div class="between"><div class="title">${kick(2)}<h1>${s.sample?'Образец':patterns[mode]}</h1></div>${help}</div>
<div class="cols work"><div class="stack"><div class="card stack">
<div class="between"><h2>${!r?(mode?'Набор':'Цепочка'):`Ряд ${r} из ${m}`}</h2><span class="pill">${dir==='←'?'← Справа налево':'Слева направо →'}</span></div>
<div class="chart" tabindex="0" aria-label="Схема полотна. ${n} петель, ${m} рядов."><div style="position:relative"><canvas style="position:sticky;top:0;left:0"></canvas></div></div>
<div class="chartTools">${legend()}${btn(icon('expand',18),'reference()','outline','aria-label="Весь узор"')}</div>
<div class="between small"><b>Готово рядов · ${finished} из ${m}</b><span>${height}</span></div><progress value="${finished}" max="${m}"></progress>
</div>
<div class="card stack extra"><h3>${r?'Как вязать этот ряд':mode?'Набор петель':'Начальная цепочка'}</h3>${mode?knitInstructions(r,n):instructions(r,n)}
<details><summary>Проверка узора${icon('down',18)}</summary><p>${mode?'На спице должно остаться '+n+' петель. Вяжите по стрелкам снизу вверх. В чётных рядах показаны действия с изнанки.':'Пересчитайте верхушки столбиков вместе с подъёмом. В каждом ряду их '+n+', число кратно трём. Рельефные столбики ложатся над рельефными, обычные — над обычными. Через пару рядов появятся ячейки.'}</p></details></div></div>
<div class="stack"><section class="card mint stack control"><div class="between"><b>${r?'Петель в ряду':mode?'Петель на спице':'Воздушных петель'}</b><strong class="big">${i} / ${max}</strong></div>
<progress value="${i}" max="${max}"></progress>
<div class="now" aria-live="polite"><span class="pill">${end?'Проверка':'Сейчас'}</span><div class="focus">${end?(r?(r===m?'Проверьте последний ряд':'Пересчитайте петли и поверните'):mode?'Проверьте набор':'Пересчитайте цепочку'):now}</div></div>
${next(end?r?'Ряд готов':mode?'Набор готов':'Цепочка готова':mode&&!r?'Петля набрана':'Петля связана',end?'finishRow()':'tick()')}
<p class="explain">${mode&&end?'Нужно '+n+' петель на спице. '+(r===m?'Осталось закрыть край.':!r?'Возьмите спицу с набором в левую руку.':'Поверните полотно и поменяйте спицы местами.'):end?(r?'Вместе с первым столбиком должно быть '+n+'. '+(r<m?'Поверните полотно другой стороной к себе.':'Это последний ряд.'):'В цепочке должно быть '+max+' петель без петли на крючке.'):explain}</p>
<div class="between">${btn(icon('undo',18)+'Отменить','undo()','link',!r&&!i?'disabled':'')}${end?'':btn(icon('book',19)+'Как вязать','learn('+kind+')','link')}</div></section>
${!end?btn('Отметить весь ряд','markFull()','link quick'):''}
${mode?tip('Повернув работу, читайте следующую строку схемы по стрелке. Каждый знак уже показывает, как вязать на этой стороне.','Как читать схему'):tip(kind===2?'Нащупайте ножку пальцем. Введите крючок справа от неё и выведите слева.':'Если полотно стягивается, вытягивайте петли выше или возьмите крючок на размер больше.')}
</div></div>`
drawChart()
}
function learn(l){s.lesson=l;s.frame=0;side=wrong=false;go(1);showFrame()}
function resetAsk(){popup('Начать заново?',`<p>Счётчик ${s.sample?'образца':'полотна'} обнулится. Настройки сохранятся.</p>${next('Обнулить счётчик',`s.${s.sample?'test':'piece'}=blank();go(2)`)}${btn('Отмена','dialog.close()','link')}`)}
function tick(){
let {p,r,i,lift,end}=current()
if(end)return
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
delete p.beforeFill
if(r===m)p.done=true
else{p.r++;p.i=!mode&&p.r===1?1:0;p.lift=0}
go(2)
}
function instructions(r,n){
let rep=n/3-1
if(!r)return `<p>Наберите ${n+2} воздушных петель (ВП). Это ${n} петель узора и ещё 2. Отмечайте каждую петлю кнопкой.</p>`
if(r===1)return `<ol><li>Свяжите столбик с накидом (ССН) в четвёртую воздушную петлю от крючка. Три пропущенные петли считаются первым столбиком.</li><li>Далее по одному ССН в каждую петлю цепочки до конца. Поверните полотно.</li></ol>`
return `<p>Воздушная петля — ВП. Столбик с накидом — ССН. Рельефный лицевой столбик с накидом — РЛС.</p><ol><li>3 ВП подъёма заменяют первый столбик.</li>${rep?`<li><b>Повторите ${rep} ×</b><br>${r%2?'1 ССН в следующую петлю, затем по 1 РЛС вокруг каждой из двух следующих ножек.':'1 РЛС вокруг следующей ножки, затем по 1 ССН в две следующие петли.'} Останется две петли.</li>`:''}<li>${r%2?'По 1 ССН в предпоследнюю и последнюю петли.':'1 РЛС вокруг предпоследней ножки и 1 ССН в последнюю петлю (в верх подъёма).'} Поверните полотно.</li></ol><p class="small">Дальше чередуйте ряды 2 и 3 до нужной высоты.</p>`
}
function symbol(k){return `<svg width="19" height="24" viewBox="-10 -12 20 24" stroke="currentColor" stroke-width="1.7" fill="none">${k?'<path d="M-6-9H6M0-9V6M-4 0L4-5'+(k===2?'M0 6q-6 6-6-1t6 1':'V-5M0 6v4')+'"/>':'<ellipse rx="8" ry="4"/>'}</svg>`}
