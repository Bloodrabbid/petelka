// Свитер-паутинка: проект на спицах. Круглая кокетка, вязание сверху вниз.
// Все числа считаются из обхвата груди, свободы облегания и плотности.
const SWEATER=4
const eases=[['По фигуре',6],['Свободно',12],['Оверсайз',20]]
const even=x=>2*Math.round(x/2)
const toHalf=x=>Math.round(x*2)/2
const cm=x=>fmt(toHalf(x))+' см'
const times=n=>n+' '+plural(n,['раз','раза','раз'])
function sweaterDefaults(){return {bust:'88',ease:1,bodyLen:'31',sleeveLen:'44',stage:0,step:0,n:0,tally:0,shop:[]}}

function sweater(){
let bust=num('bust'),ease=(eases[s.ease]||eases[1])[1],own=num('g'),g=own||19
let bodyLen=num('bodyLen'),sleeveLen=num('sleeveLen')
let error=bust<60||bust>150?'Обхват груди — от 60 до 150 см.':s.g&&(own<10||own>32)?'Плотность — от 10 до 32 петель в 10 см.':bodyLen<15||bodyLen>60?'Длина тела — от 15 до 60 см.':sleeveLen<20||sleeveLen>60?'Длина рукава — от 20 до 60 см.':''
if(error)return {error}
let chest=bust+ease,body=even(chest*g/10)
let neckCm=Math.min(58,Math.max(46,.25*bust+30)),neck=4*Math.round(neckCm*g/40)
let armCm=.3*bust+1.5+ease/2,sleeve=even(armCm*g/10)
let under=Math.max(4,Math.round(.37*g))
let yoke=body+2*sleeve-4*under,grow=yoke-neck
let depth=toHalf(.1*bust+9.2+(ease-12)*.08)
// Four increase rounds. The first three add 5/19 of the growth each and
// never more than one stitch in two; the last one takes what is left.
let rounds=[],cur=neck,left=grow
for(let i=0;i<4;i++){
let k=i<3?Math.min(Math.round(grow*5/19),Math.floor(cur/2)):left
let a=Math.max(0,Math.floor(cur/k)-1)
rounds.push({k,a,rest:cur-k*(a+1),to:cur+k})
cur+=k;left-=k
}
let back=(body-2*under)/2,part=sleeve-under
let wrist=Math.min(sleeve,even((.2*bust+7.7)*g/10)),cuff=Math.min(wrist,even((.15*bust+7.8)*g/10))
let dec=(sleeve-wrist)/2,plain=sleeveLen-5,gap=dec?Math.max(.5,Math.floor((plain-5)/dec*2)/2):0
let last=wrist-cuff,lastA=last?Math.max(0,Math.floor(wrist/last)-2):0
let grams=180*(chest*(depth+bodyLen)+2*armCm*sleeveLen)/7883
return {rough:!own,g,bust,chest,body,neck,neckCm,sleeve,armCm,under,yoke,depth,rounds,back,half:Math.floor(back/2),part,
wrist,cuff,dec,gap,plain,last,lastA,lastRest:last?wrist-last*(lastA+2):0,
sr:Math.round(.3*neck),srStep:Math.max(3,Math.round(.05*neck)),bodyLen,sleeveLen,grams,balls:Math.ceil(grams*1.05/25)}
}

// ---------- Рисунок свитера ----------
const swShape={
yoke:'M151 76H229L288 136H92Z',body:'M115 136H265V229H115Z',
left:'M92 136H115L30 237L9.5 220Z',right:'M288 136H265L350 237L370.5 220Z',
outline:'M151 76H229L370.5 220L350 237L265 136V229H115V136L30 237L9.5 220Z'
}
// on: какие части подсветить ('neck yoke body left right' или 'all'); marks: номера этапов.
function sweaterSvg(on='',marks=false,label='Свитер'){
const lit=k=>on==='all'||on.split(' ').includes(k)
const fill=k=>on?lit(k)?'#2f7c69':'#efe3dc':'#e7c5c3'
const rib=k=>on?lit(k)?'#1d5a4b':'#dccdc4':'#cf9f9e'
const edge=on?'#b9aca0':'#b98e8d'
const badge=(x,y,n)=>`<g><circle cx="${x}" cy="${y}" r="13" fill="#fffefa" stroke="#20594a" stroke-width="1.6"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#20594a">${n}</text></g>`
return `<svg class="sweater" viewBox="0 0 380 262" role="img" aria-label="${label}">
${on?'':`<path d="${swShape.outline}" fill="none" stroke="#e7c5c3" stroke-width="13" stroke-linejoin="round" opacity=".45" style="filter:blur(2.5px)"/><path d="${swShape.outline}" fill="none" stroke="#e7c5c3" stroke-width="9" stroke-linecap="round" stroke-dasharray=".6 4.6" stroke-linejoin="round"/>`}
${['yoke','body','left','right'].map(k=>`<path d="${swShape[k]}" fill="${fill(k)}" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"/>`).join('')}
<path d="M151 76Q190 70 229 76Q190 94 151 76Z" fill="${on?'#e2d6cd':'#c99998'}"/><path d="M151 77Q190 95 229 77" stroke="${rib(on.includes('neck')?'neck':'yoke')}" stroke-width="5" stroke-dasharray="2 3" fill="none"/>
<path d="M116 221.5H264" stroke="${rib('body')}" stroke-width="14" stroke-dasharray="2.5 3.5" fill="none"/>
<path d="M35 231.5L14.5 214" stroke="${rib('left')}" stroke-width="14" stroke-dasharray="2.5 3.5" fill="none"/>
<path d="M345 231.5L365.5 214" stroke="${rib('right')}" stroke-width="14" stroke-dasharray="2.5 3.5" fill="none"/>
${on.includes('neck')?'<path d="M151 77Q190 95 229 77" stroke="#2f7c69" stroke-width="8" fill="none" stroke-linecap="round"/>':''}
${marks||(lit('yoke')&&on!=='all')?[[139,241,89],[128.5,251.5,100],[116.5,263.5,112],[105,275,124]].map(([a,b,y])=>`<path d="M${a} ${y}Q190 ${y+7} ${b} ${y}" fill="none" stroke="${on?'#fffdf6':'#a87978'}" stroke-width="1.5" stroke-dasharray="5 4"/>`).join(''):''}
${on.includes('split')?'<path d="M92 136H288" stroke="#c9623a" stroke-width="3" stroke-dasharray="6 5" fill="none"/>':''}
${marks?badge(190,54,1)+badge(190,112,2)+badge(190,178,3)+badge(318,186,4):''}
</svg>`
}

// ---------- Приёмы: пиктограммы и короткие шаги ----------
const pic=body=>`<svg class="pic" viewBox="0 0 160 96" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
const hot=d=>`<path d="${d}" stroke="#c9623a"/>`
const loopsOn=xs=>xs.map(x=>`<path d="M${x} 62V40a7 7 0 0 1 14 0v22"/>`).join('')
const techniques={
two:['В две нити',pic('<circle cx="28" cy="28" r="15"/><path d="M17 22q11 8 22 0M16 33q12-9 24 0"/><circle cx="28" cy="68" r="15"/><path d="M17 62q11 8 22 0M16 73q12-9 24 0"/><path d="M43 28Q74 28 88 48M43 68Q74 68 88 48"/>'+hot('M88 48H148')),
['Возьмите по одной нити из двух разных мотков.','Ведите их вместе, как одну нить.','Следите, чтобы спица каждый раз подхватывала обе.']],
round:['Вязание по кругу',pic('<ellipse cx="80" cy="54" rx="50" ry="26"/><ellipse cx="80" cy="54" rx="50" ry="26" stroke-width="9" stroke-dasharray="2 8" opacity=".4"/><path d="M50 14q30-10 60 0m-10-8 10 8-11 5"/><circle cx="80" cy="28" r="6" stroke="#c9623a"/>'),
['Разложите набор на столе: все петли смотрят внутрь круга.','Первой же петлёй соедините конец набора с началом.','Повесьте маркер и вяжите по спирали. Работу не поворачивайте.']],
kfb:['Прибавка: из одной петли две',pic('<path d="M20 30l11 22 11-22M60 42h26m-8-7 8 7-8 7M98 30l11 22 11-22"/>'+hot('M124 30l11 22 11-22')),
['Провяжите петлю лицевой за переднюю стенку. С левой спицы её не снимайте.','Провяжите её же ещё раз, за заднюю стенку.','Снимите петлю. Из одной стало две.']],
k2tog:['Две петли вместе',pic('<path d="M14 30l11 22 11-22M74 42h26m-8-7 8 7-8 7M118 30l11 22 11-22"/>'+hot('M40 30l11 22 11-22')),
['Введите правую спицу сразу в две петли, слева направо.','Провяжите их вместе одной лицевой. Петель стало на одну меньше.']],
ds:['Двойная петля для ростка',pic('<path d="M10 36H150"/>'+loopsOn([24,46,68])+hot('M96 62V40a6 6 0 0 1 12 0v22M105 62V37a6 6 0 0 1 12 0v25')+'<path d="M126 22a16 10 0 1 0-30 2m-6-7 6 8 8-5"/>'),
['Поверните работу. Рабочая нить лежит перед ней.','Снимите первую петлю на правую спицу как изнаночную, не провязывая.','Перекиньте нить через спицу назад и потяните. У петли появились две «ножки».','Когда дойдёте до неё снова, провяжите обе ножки как одну петлю.'],
'В движении приём хорошо видно на видео по запросу «немецкие укороченные ряды».'],
loop:['Новые петли для подмышки',pic('<path d="M10 36H112"/>'+loopsOn([22,44,66])+hot('M110 60c-14-2-15-27 2-27 15 0 13 23-2 27M112 60q18 8 36-8')+'<path d="M128 22l-10 12m0-9v9h9"/>'),
['Сделайте из рабочей нити петлю вокруг большого пальца.','Наденьте её на правую спицу и подтяните.','Повторите столько раз, сколько нужно петель.']],
pick:['Подъём петель',pic('<path d="M12 74l9 14 9-14M40 74l9 14 9-14M68 74l9 14 9-14M96 74l9 14 9-14M124 74l9 14 9-14M8 70H148"/><path d="M140 12L82 70"/>'+hot('M92 46c-12 2-16 14-8 22M100 54c-4 6-2 12 2 16')),
['Введите спицу под обе нити краевой петли.','Захватите рабочую нить и вытяните новую петлю на спицу.','В углах остаются дырочки. Их зашивают концом нити с изнанки.']],
life:['Страховочная нить',pic('<path d="M10 36H150"/>'+loopsOn([20,44,68,92,116])+hot('M6 54H138l12-6')),
['Вденьте гладкую хлопковую нить в иглу с тупым концом.','Проведите её через все петли на спице. Спицу не вынимайте.','Ошиблись выше — распускайте только до этой нити: петли не убегут.']],
magic:['Маленький круг на длинной леске',pic('<path d="M22 60q58 34 116 0"/><path d="M22 60L8 44M138 60l14-16"/><path d="M80 77c-16-8-16-34 0-34s16 26 0 34" stroke="#c9623a"/><path d="M30 64v-8m16 14v-8m68 0v8m16-14v8" opacity=".5"/>'),
['Разделите петли пополам и вытяните между половинами петлю лески.','Вяжите одну половину, вторая ждёт на леске.','Перетяните леску и вяжите вторую половину.'],
'Приём называется «магическая петля». Он заменяет чулочные спицы на рукавах.']
}
const techOrder=['two','round','kfb','k2tog','ds','loop','pick','life','magic']
function swTech(id){
let [name,art,steps,note]=techniques[id]
popup(name,`<div class="techArt">${art}</div><ol>${steps.map(x=>`<li>${x}</li>`).join('')}</ol>${note?`<p class="small">${note}</p>`:''}`)
}
const mohairRules=[
['undo','Распускать почти нельзя','Ворсинки сцепляются, и нить рвётся. Считайте петли и страхуйтесь нитью.'],
['snow','Морозилка выручает','Нужно распустить? Положите вязание в пакете в морозилку на 20–30 минут. Тяните нить в сторону, по одной петле.'],
['stitches','Свободные петли','Не затягивайте нить. Полотно на спицах редкое, после стирки ворс закрывает просветы.'],
['sun','Свет и фон','Вяжите при ярком свете. На колени положите ткань, контрастную к пряже.'],
['chain','Новый моток без узла','Провяжите 3–4 петли старой и новой нитью вместе. Концы спрячьте в конце.'],
['ruler','Примерка со спицами','Свитер вяжется сверху вниз. Переведите петли на длинную леску и надевайте.'],
['pen','Спицы','Дерево и бамбук держат скользкую нить. Стык лески и спицы должен быть гладким.'],
['info','Колючесть','Приложите моток к шее на 10 минут до покупки всей партии.']
]
function swHacks(){go(1);$('#mohair')?.scrollIntoView({block:'start'})}
function swLearnExtra(){
return `<section class="stack swBlock"><h2>${icon('book',25)}Приёмы для свитера</h2><div class="techGrid">${techOrder.map(id=>btn(techniques[id][1]+'<span>'+techniques[id][0]+'</span>',`swTech('${id}')`,'tech')).join('')}</div></section>
<section class="stack swBlock" id="mohair"><h2>${icon('bulb',25)}Лайфхаки с мохером</h2><div class="ruleGrid">${mohairRules.map(([k,t,d])=>`<div class="rule">${icon(k,24)}<div><b>${t}</b>${d}</div></div>`).join('')}</div></section>`
}

// ---------- Экран «Мерки» ----------
function swChoice(){
return `<div class="swatches">${[2,3,1].map(id=>btn('<span class="sampleArt photo'+id+'"></span>'+patterns[id],'changeMode('+id+',true)',id===mode?'chosen':'','aria-pressed="'+(id===mode)+'"')).join('')}</div>
${btn('<span class="sampleArt art">'+sweaterSvg()+'</span><span><b>Свитер-паутинка</b><small>Проект из кид-мохера: мерки, расчёт, вязание по шагам</small></span>','changeMode('+SWEATER+',true)','project'+(mode===SWEATER?' chosen':''),'aria-pressed="'+(mode===SWEATER)+'"')}
${mineCard()}`
}
function swForm(){
main.innerHTML=`<section class="cover swCover"><div class="macro art">${sweaterSvg()}</div><div class="intro">
${kick(0)}<h1>Свитер-<em>паутинка</em></h1>
<p>Кид-мохер, круглая кокетка, сверху вниз без швов</p>
<div class="row">${btn(icon('ball',18)+'Какая пряжа','swYarn()','watch')}${btn(icon('bulb',18)+'Лайфхаки','swHacks()','openMap')}</div></div></section>
${swChoice()}
<div class="cols swCols"><div class="stack"><section class="card form">
${heading('ruler','Мерки')}
<div class="grid swMeasure">${input('bust','Обхват груди, см','88',true)}<div><label>Посадка</label><div class="tabs easeTabs">${eases.map(([t,e],i)=>btn(t+'<small>+'+e+' см</small>','swEase('+i+')',i===s.ease?'on':'','aria-pressed="'+(i===s.ease)+'"')).join('')}</div></div></div>
<hr><div class="between density">${heading('density','Плотность')}${btn(icon('help',17)+'Как связать образец?','swSwatch()','link')}</div>
<div class="grid">${input('g','Петель в 10 см','Например, 19')}${input('v','Рядов в 10 см','Например, 26')}</div>
<hr><details><summary>${icon('pen')}&#8203;Длина тела и рукава${icon('down',19)}</summary><div class="grid">${input('bodyLen','Тело от подмышки, см','31',true)}${input('sleeveLen','Рукав от подмышки, см','44',true)}</div><p class="small">Обе длины вместе с резинкой 5 см. Их легко уточнить примеркой в процессе.</p></details>
</section>
<section class="card stack" id="swShop"></section></div>
<aside class="stack"><section class="card mint calc"><div class="between">${heading('calc','Ваш расчёт')}<div class="saved"></div></div><div id="swResults" aria-live="polite"></div></section>
${tip('Числа пересчитываются под любую плотность. Свяжите образец, впишите свои петли в 10 см — и схема подстроится.','Образец вместо догадок')}</aside></div>`
save();swResults();swShop()
}
function swEase(i){s.ease=i;save();document.querySelectorAll('.easeTabs button').forEach((b,j)=>{b.className=j===i?'on':'';b.setAttribute('aria-pressed',j===i)});swResults();swShop()}
function swResults(){
let c=sweater(),el=$('#swResults')
if(!el)return
if(c.error){el.innerHTML=`<p class="warn">${c.error}</p>`;return}
let rows=[['Горловина','набрать '+loops(c.neck)],['Кокетка',c.yoke+' п. после 4 кругов прибавок'],['Тело',c.body+' п. · обхват '+fmt(c.chest)+' см'],['Рукава',c.sleeve+' → '+c.wrist+' → '+c.cuff+' п.']]
el.innerHTML=`<div class="swScheme">${sweaterSvg('',true,'Схема свитера: горловина, кокетка, тело, рукава')}</div>
<div class="metrics">${rows.map(([t,v],i)=>`<div class="metric"><i class="num">${i+1}</i><span>${t}</span><strong>${v}</strong></div>`).join('')}<div class="metric">${icon('ball')}<span>Пряжа</span><strong>${c.balls} ${plural(c.balls,['моток','мотка','мотков'])} по 25 г</strong></div></div>
${c.rough?`<p class="warn soft">${icon('info',17)}Расчёт предварительный: взята плотность 19 петель в 10 см. Свяжите образец и впишите свою.</p>`:''}
${next(s.stage||s.step?'Продолжить вязание':'К вязанию по шагам','go(2)')}`
}
const shopList=c=>[
['Кид-мохер на шёлке',`${c.balls} ${plural(c.balls,['моток','мотка','мотков'])} по 25 г, около 210 м в мотке, одна партия`],
['Круговые спицы 4,5 мм','леска 40 см и 80 см, для полотна'],
['Круговые спицы 3,5 мм','леска 40 см и 80 см, для резинок'],
['Чулочные спицы 4,5 и 3,5 мм','для низа рукавов; заменяет «магическая петля»'],
['Маркеры','один заметный и несколько простых'],
['Гладкая хлопковая нить и игла','контрастный цвет, тупой конец иглы']
]
function swShop(){
let c=sweater(),el=$('#swShop')
if(!el||c.error)return
let got=s.shop||[]
el.innerHTML=`<div class="between">${heading('bag','Что купить')}${btn(icon('help',17)+'Как выбрать пряжу','swYarn()','link')}</div>
<div class="checks">${shopList(c).map(([t,d],i)=>btn(`<i class="box">${got.includes(i)?icon('check',16):''}</i><span><b>${t}</b>${d}</span>`,'swBuy('+i+')',got.includes(i)?'got':'','role="checkbox" aria-checked="'+got.includes(i)+'"')).join('')}</div>
<p class="small">Спицы подбирают по образцу: если полотно нравится на других, берите их, а для резинок — на 1 мм тоньше.</p>`
}
function swBuy(i){let got=s.shop||[];s.shop=got.includes(i)?got.filter(x=>x!==i):got.concat(i);save();swShop()}
function swYarn(){
popup('Какая пряжа нужна',`<div class="yarnLabel"><b>Читаем этикетку</b>
<div class="ok">${icon('check',18)}<span><b>Состав</b>65–75% кид-мохера и шёлк</span></div>
<div class="ok">${icon('check',18)}<span><b>Моток</b>25 г = 200–240 м</span></div>
<div class="ok">${icon('check',18)}<span><b>Партия</b>один номер на всех мотках</span></div>
<div class="no">${icon('close',18)}<span><b>Не то</b>мохер с акрилом, 100 г = 200 м: это толстая пряжа</span></div></div>
<table class="miniTable"><tr><th>Пример</th><th>Состав</th><th>В мотке</th></tr>
<tr><td>DROPS Kid-Silk</td><td>75% мохер, 25% шёлк</td><td>210 м</td></tr>
<tr><td>Lana Grossa Silkhair</td><td>70% мохер, 30% шёлк</td><td>210 м</td></tr>
<tr><td>Gazzal Super Kid Mohair</td><td>мохер, меринос, полиамид</td><td>237 м</td></tr></table>
<div class="duo"><div><b>В две нити</b>Спицы 4,5 мм. Полотно воздушное, слегка просвечивает и держит форму. Расчёт сделан для этого варианта.</div><div><b>В одну нить</b>Прозрачная паутинка, под низ нужен топ. Нить скользит, каждая неровность видна. Пряжи уходит на треть меньше.</div></div>
<ul class="plain"><li><b>Цвет.</b> Светлый или средний: в тёмной пушистой пряже петель не видно.</li><li><b>Колючесть.</b> Приложите моток к шее на 10 минут.</li><li><b>Бобины.</b> Дешевле, но нить тоньше и раскрывается после стирки. Для первого раза удобнее мотки.</li></ul>`)
}
function swSwatch(){
popup('Образец и плотность',`<p>Образец показывает плотность и то, как пряжа ведёт себя после стирки.</p>
<ol><li>Наберите 30 петель в две нити на спицы 4,5 мм.</li><li>Свяжите 14 см лицевой гладью: лицевые ряды лицевыми, изнаночные изнаночными.</li><li>Закройте петли, замочите образец на 15 минут в прохладной воде с шампунем, отожмите в полотенце.</li><li>Высушите расправленным, не растягивая.</li><li>В середине посчитайте петли и ряды на 10 см и впишите на экране «Мерки».</li></ol>
${tip('Полотно должно быть мягким и рыхлым. Жёсткое — возьмите спицы толще. Слишком редкое — тоньше. Расчёт подстроится под любую плотность.','Какая плотность правильная')}
${next('Понятно','dialog.close()')}`)
}

// ---------- Этапы и шаги ----------
function swStages(c){
const count=(n,forms)=>({total:n,forms})
const rib=cmLen=>`Спицы 3,5 мм. 1 лицевая, 1 изнаночная. Вяжите ${cmLen} см.`
let rise=[3,4,5,6].map(r=>({t:`Ряд ${r} · ${r%2?'лицо':'изнанка'}`,big:'Двойная петля',d:`${r%2?'Лицевыми':'Изнаночными'} до двойной петли прошлого поворота. Провяжите её как одну петлю и ещё ${c.srStep} ${r%2?'лицевых':'изнаночных'}. Поверните работу.`,tech:'ds'}))
let yoke=[]
const between=[['Свободные петли','Не затягивайте нить. Полотно кажется редким, но после стирки ворс закроет просветы.'],['Длинная леска','Петлям стало тесно? Перейдите на леску 80 см.'],['Свет и фон','Вяжите при ярком свете. Положите на колени ткань, контрастную к пряже: петли видно лучше.'],['Новый моток','Узлов не завязывайте. Провяжите 3–4 петли старой и новой нитью вместе.']]
c.rounds.forEach((q,i)=>{
yoke.push({t:`Круг прибавок ${i+1} из 4`,big:q.a?`${q.a} лиц., прибавка`:'Прибавка в каждой петле',d:`Повторите ${times(q.k)}.${q.rest?` В конце ${q.rest} лиц.`:''} Должно стать ${loops(q.to)}.`,count:count(q.k,['повтор','повтора','повторов']),tech:'kfb',tip:['Сверьте счёт','Пересчитайте петли и проденьте страховочную нить. Разница в 1–3 петли не страшна: поправьте её в следующем круге.']})
yoke.push({t:'Вяжите ровно',big:`до ${cm(c.depth*(i+1)/4)} от резинки`,d:'По кругу лицевыми. Меряйте по середине переда.',tally:true,tip:between[i]})
})
yoke.push({t:'Примерьте кокетку',big:'Низ у подмышки?',d:'Наденьте свитер прямо со спицами. Низ кокетки должен доходить до подмышки. Не доходит — довяжите 1–2 см.',tip:['Примерка со спицами','Переведите петли на длинную леску или страховочную нить, чтобы они не соскочили.'],tech:'life'})
const sleeve=n=>[
{t:'Верните петли на спицы',big:loops(c.part),d:'Переведите петли рукава с нити на спицы 4,5 мм: короткие круговые или чулочные.',tech:'magic'},
{t:'Поднимите петли подмышки',big:`Всего ${loops(c.sleeve)}`,d:`Начните с середины подмышки: поднимите ${Math.ceil(c.under/2)}, провяжите ${c.part} рукава, поднимите ещё ${Math.floor(c.under/2)}. Повесьте маркер.`,tech:'pick'},
{t:'Вяжите ровно',big:'4 см',d:'По кругу лицевыми.',tally:true},
...(c.dec?[{t:'Убавки',big:`${times(c.dec)}, каждые ${cm(c.gap)}`,d:`Круг убавок: 1 лиц., 2 вместе, лицевыми до последних 3 петель, 2 вместе, 1 лиц. Между убавками вяжите ровно. Останется ${loops(c.wrist)}.`,count:count(c.dec,['убавка','убавки','убавок']),tech:'k2tog',tip:['Мерка вместо счёта','Чтобы не считать круги, меряйте рукав сантиметром от подмышки.']}]:[]),
{t:'Вяжите ровно',big:`до ${cm(c.plain)} от подмышки`,d:'Примерьте: вместе с манжетой 5 см рукав доходит до косточки запястья.',tally:true},
...(c.last?[{t:'Последний круг',big:c.lastA?`${c.lastA} лиц., 2 вместе`:'2 вместе по всему кругу',d:`Повторите ${times(c.last)}.${c.lastRest?` В конце ${c.lastRest} лиц.`:''} Останется ${loops(c.cuff)}.`,count:count(c.last,['повтор','повтора','повторов']),tech:'k2tog'}]:[]),
{t:'Манжета',big:'5 см резинки',d:rib(5)+' Закройте петли свободно.',tip:n?['Два одинаковых рукава','Положите готовый рукав рядом и сверяйте длину по нему.']:['Свободный край','Закрывайте петли правой спицей 4,5 мм, тогда манжета не стянет запястье.']}
]
return [
{name:'Горловина',part:'neck',steps:[
{t:'Наберите петли',big:loops(c.neck),d:'В две нити, на спицу 4,5 мм. Подойдёт набор «длинный хвост» или вязаный.',tech:'two',tip:['Свободный край','Набирайте на спицу толще, чем для резинки. Тугой край давит на шею, а исправить его потом нельзя.']},
{t:'Замкните в круг',big:'Спицы 3,5 мм',d:'Проверьте, что набор не перекручен. Повесьте маркер: здесь начало круга и середина спинки.',tech:'round',tip:['Проверка до первой петли','Перекрученный набор исправляется только сейчас. Позже останется начать заново.']},
{t:'Резинка 1 × 1',big:'6 кругов',d:'1 лицевая, 1 изнаночная. Получится около 2 см.',count:count(6,['круг','круга','кругов']),tip:['Нить между спицами','Перед изнаночной петлёй переводите нить вперёд между спицами, перед лицевой — назад. Через спицу не перебрасывайте.']},
{t:'Примерьте горловину',big:'Проходит через голову?',d:'Горловина должна надеваться свободно. Тесно — наберите заново свободнее.',tip:['Сейчас или никогда','Тугую горловину позже не исправить. Три круга заново — это быстро.']}]},
{name:'Росток',part:'neck yoke',steps:[
{t:'Смените спицы',big:'Спицы 4,5 мм',d:'Свяжите 1 круг лицевыми.',tip:['Зачем росток','Он поднимает спинку на 2 см. Без него вырез спереди ползёт к горлу.']},
{t:'Ряд 1 · лицо',big:`${c.sr} лицевых`,d:'Затем поверните работу изнанкой к себе.'},
{t:'Ряд 2 · изнанка',big:'Двойная петля',d:`Изнаночными до маркера и ещё ${c.sr} за ним. Поверните работу.`,tech:'ds'},
...rise,
{t:'Обратно в круг',big:'До маркера',d:'Двойная петля, затем лицевыми до маркера. Свяжите ещё 1 круг: две оставшиеся двойные петли провяжите каждую как одну.',tech:'ds'}]},
{name:'Кокетка',part:'yoke',steps:yoke},
{name:'Разделение',part:'split',steps:[
{t:'Половина спинки',big:`${c.half} лицевых`,d:'От маркера. Это один круг, на котором рукава уходят на нить.'},
{t:'Рукав на нить',big:loops(c.part),d:'Переведите их иглой на вспомогательную нить.',tech:'life'},
{t:'Подмышка',big:`+ ${loops(c.under)}`,d:'Наберите новые петли на правую спицу.',tech:'loop'},
{t:'Перед',big:`${c.back} лицевых`,d:'Вяжите до второго рукава.'},
{t:'Второй рукав на нить',big:loops(c.part),d:'Переведите на вторую вспомогательную нить.',tech:'life'},
{t:'Вторая подмышка',big:`+ ${loops(c.under)}`,d:'Наберите новые петли на правую спицу.',tech:'loop'},
{t:'До маркера',big:`${c.back-c.half} лицевых`,d:`На спицах должно быть ${loops(c.body)} тела.`,tip:['Сверьте счёт','Самое время пересчитать петли и продеть страховочную нить.']}]},
{name:'Тело',part:'body',steps:[
{t:'Вяжите по кругу',big:`${cm(c.bodyLen-5)} от подмышки`,d:'Лицевыми. Примерьте и выберите длину: впереди ещё 5 см резинки.',tally:true,tip:['Страховка каждые 8–10 см','Проденьте нить через петли на спице. Ошибка выше неё обойдётся в пару кругов, а не в полсвитера.'],tech:'life'},
{t:'Резинка низа',big:'5 см резинки',d:rib(5)+' Леска 80 см.',tally:true},
{t:'Закройте петли',big:'Свободно, по рисунку',d:'Лицевую закрывайте лицевой, изнаночную изнаночной. Правая спица — 4,5 мм.',tip:['Край не стянет','Толстая спица в правой руке делает закрытый край таким же эластичным, как резинка.']}]},
{name:'Рукав 1',part:'left',steps:sleeve(0)},
{name:'Рукав 2',part:'right',steps:sleeve(1)},
{name:'Отделка',part:'all',steps:[
{t:'Спрячьте концы',big:'По 5–6 см',d:'Иглой, вдоль петель изнанки. Дырочки под мышками зашейте теми же концами.'},
{t:'Постирайте',big:'Вода до 30 °C',d:'Руками, с шампунем. Не трите и не выкручивайте: отожмите в полотенце.'},
{t:'Высушите лёжа',big:'Разложите по размерам',d:`Обхват ${fmt(c.chest)} см, значит ширина на столе ${fmt(c.chest/2)} см. Сушите на полотенце, не на вешалке.`,tip:['Ворс раскроется','После первой стирки полотно станет ровнее и пушистее.']}]}
]
}
function swNow(){
let c=sweater()
if(c.error)return {c}
let stages=swStages(c)
s.stage=Math.min(Math.max(0,s.stage|0),stages.length-1)
let stage=stages[s.stage]
s.step=Math.min(Math.max(0,s.step|0),stage.steps.length-1)
let step=stage.steps[s.step],total=step.count?.total||0
s.n=Math.min(Math.max(0,s.n|0),total)
return {c,stages,stage,step,total,counting:total>0&&s.n<total,final:s.stage===stages.length-1&&s.step===stage.steps.length-1}
}
function swWork(){
let {c,stages,stage,step,total,counting,final}=swNow()
if(c.error){main.innerHTML=title(2,'Вяжу')+`<div class="card stack"><h2>Сначала мерки</h2><p class="warn">${c.error}</p>${next('К меркам','go(0)')}</div>`;return}
let unit=step.count?step.count.forms[0]:''
main.innerHTML=`<div class="between"><div class="title">${kick(2)}<h1>Свитер-паутинка</h1></div>${btn(icon('repeat',17)+'Сначала','swResetAsk()','link')}</div>
<div class="stages" role="tablist" aria-label="Этапы свитера">${stages.map((x,i)=>btn(`<i>${i<s.stage?icon('check',14):i+1}</i>${x.name}`,'swStage('+i+')',i===s.stage?'on':i<s.stage?'done':'',i===s.stage?'aria-current="step"':'')).join('')}</div>
<div class="cols swWork"><div class="stack"><section class="card mint stack control">
<div class="between"><span class="pill">Этап ${s.stage+1} из ${stages.length} · шаг ${s.step+1} из ${stage.steps.length}</span><div class="miniMap">${sweaterSvg(stage.part,false,'Сейчас: '+stage.name)}</div></div>
<div class="now" aria-live="polite"><h2>${step.t}</h2><div class="focus">${step.big}</div><p class="explain">${step.d}</p></div>
${total?`<div class="between"><b>${counting?'Сейчас '+unit+' '+(s.n+1)+' из '+total:'Готово'}</b><strong class="big">${s.n} / ${total}</strong></div><progress value="${s.n}" max="${total}"></progress>`:''}
${step.tally?`<div class="tally">${btn('−','swTally(-1)','',(s.tally?'':'disabled ')+'aria-label="Минус один круг"')}<span><b>${s.tally|0}</b> ${plural(s.tally|0,['круг','круга','кругов'])}${num('v')?` · ≈ ${cm((s.tally|0)*10/num('v'))}`:''}</span>${btn('+','swTally(1)','','aria-label="Плюс один круг"')}</div>`:''}
${next(counting?'+1 '+unit:final?'Свитер готов':'Шаг готов','swTap()')}
<div class="between">${btn(icon('undo',18)+'Назад','swBack()','link',!s.stage&&!s.step&&!s.n?'disabled':'')}${step.tech?btn(icon('book',19)+'Как это делается',`swTech('${step.tech}')`,'link'):counting?btn('Отметить все','swFill()','link'):''}</div>
</section>
<div class="aux">${counting&&step.tech?btn(icon('check',17)+'Отметить все','swFill()','link'):'<span></span>'}${wakeToggle()}</div></div>
<div class="stack">${step.tip?tip(step.tip[1],step.tip[0]):''}
${c.rough?`<div class="tip check">${icon('info',25)}<div><b>Числа предварительные</b>Плотность не указана, расчёт сделан на 19 петель в 10 см.<div class="row">${btn('Вписать свою','go(0)','outline')}</div></div></div>`:''}
<details class="card compact"${innerWidth>780?' open':''}><summary>${icon('rows',25)}Шаги этапа «${stage.name}»${icon('down',19)}</summary><ol class="stepList">${stage.steps.map((x,i)=>`<li class="${i<s.step?'done':i===s.step?'on':''}">${btn(`<b>${x.t}</b><span>${x.big}</span>`,'swStep('+i+')','')}</li>`).join('')}</ol></details></div></div>`
// Keep the current stage chip in view without moving the page.
let strip=$('.stages'),chip=$('.stages .on')
if(strip&&chip)strip.scrollLeft=chip.offsetLeft-strip.clientWidth/2+chip.clientWidth/2
}
function swSet(stage,step){s.stage=stage;s.step=step;s.n=0;s.tally=0;save();swWork();window.scrollTo(0,0)}
function swStage(i){if(i!==s.stage)swSet(i,0)}
function swStep(i){if(i!==s.step)swSet(s.stage,i)}
function swTap(){
let {stages,stage,counting,final}=swNow()
if(!stages)return
if(counting){s.n++;buzz(8);keepAwake();save();swWork();return}
buzz([14,50,14])
if(final)return swDone()
if(s.step<stage.steps.length-1)swSet(s.stage,s.step+1)
else swSet(s.stage+1,0)
}
function swFill(){let {total}=swNow();s.n=total;save();swWork()}
function swTally(d){s.tally=Math.max(0,(s.tally|0)+d);if(d>0)buzz(8);save();swWork()}
function swBack(){
let {stages}=swNow()
if(!stages)return
if(s.n){s.n--;save();swWork();return}
if(s.step)return swSet(s.stage,s.step-1)
if(s.stage)swSet(s.stage-1,stages[s.stage-1].steps.length-1)
}
function swResetAsk(){popup('Начать свитер заново?',`<p>Этапы и счётчики обнулятся. Мерки и список покупок сохранятся.</p>${next('Начать с горловины','dialog.close();swSet(0,0)')}${btn('Отмена','dialog.close()','link')}`)}
function swDone(){popup('Свитер готов!',`<div class="techArt">${sweaterSvg()}</div><p>Дайте ему высохнуть лёжа. На экране «Уход» собраны правила стирки и разбор частых ошибок.</p>${next('К уходу','go(3)')}`)}

// ---------- Экран «Уход» ----------
const careRules=[['drop','Стирка руками','Вода не теплее 30 °C, шампунь или средство для шерсти.'],['close','Не тереть, не выкручивать','Воду отжимают, завернув вещь в полотенце.'],['rows','Сушить лёжа','На вешалке мокрый свитер вытягивается.'],['form','Хранить сложенным','На плечиках мохер растягивается в длину.']]
const troubles=[
['После круга прибавок петель на 1–3 больше или меньше','Не распускайте. В следующем круге незаметно убавьте или прибавьте нужное число петель.'],
['Спустилась петля','Сразу поймайте её булавкой или маркером. Поднимите крючком вверх по «лесенке» и верните на спицу.'],
['Набор перекрутился при замыкании в круг','Исправляется только в первом круге. Позже остаётся начать заново, поэтому набор проверяют до замыкания.'],
['Полотно плотное и жёсткое','Вяжите свободнее или возьмите спицы на полразмера толще.'],
['Край резинки стягивает','Закройте петли заново спицей на размер толще.'],
['Дырочки под мышкой','Зашейте концом нити с изнанки.'],
['После стирки свитер вытянулся в длину','Намочите снова, разложите, подтолкните полотно руками к нужной длине и высушите лёжа.']
]
function swCare(){
main.innerHTML=title(3,'Отделка и уход')+`<div class="cols"><div class="stack">
<section class="card stack">${heading('drop','Уход за мохером')}<div class="ruleGrid care">${careRules.map(([k,t,d])=>`<div class="rule">${icon(k,24)}<div><b>${t}</b>${d}</div></div>`).join('')}</div></section>
<section class="card stack">${heading('help','Если что-то пошло не так')}<p class="small">Большинство ошибок в пушистой пряже исправляется без роспуска: ворс скрывает мелкие неровности.</p>${troubles.map(([q,a])=>`<details class="trouble"><summary>${q}${icon('down',18)}</summary><p>${a}</p></details>`).join('')}</section></div>
<div class="stack"><section class="card mint stack sequin">${heading('sparkle','Дальше: жилет с пайетками')}<p>Пайетки продают уже нанизанными на тонкую нить. Её вяжут вместе с основной пряжей, в две нити.</p>${next('Шпаргалка по пайеткам','swSequins()')}</section>
${tip('Свитер стоит связать первым. На нём отрабатываются круговое вязание, прибавки и резинка. Жилет добавит убавки пройм и подъём петель по краю.','Порядок проектов')}</div></div>`
}
function swSequins(){
popup('Пайетки: шпаргалка',`<div class="checks static">${[['Пайеточная нить','ищите «пайетки на хлопке» или «микропайетки на хлопке»; пайетки 2–3 мм мягче и не цепляются'],['Пряжа-компаньон','кид-мохер даёт блеск «в дымке», гладкий меринос — чёткий'],['Та же пряжа без пайеток','для резинок горловины, пройм и низа'],['Металлические спицы','с гладким стыком лески: пайетки скользят и не цепляются']].map(([t,d])=>`<div><i class="box">${icon('check',16)}</i><span><b>${t}</b>${d}</span></div>`).join('')}</div>
<ul class="plain"><li><b>Сторона.</b> Пайетки чаще ложатся на изнанку петли. Поправляйте их пальцем каждые несколько рядов или сделайте лицом изнаночную гладь.</li><li><b>Края.</b> Набор, резинки и закрытие вяжите без пайеточной нити, иначе край колет шею и подмышки.</li><li><b>Метраж.</b> Пайеточной нити нужно столько же метров, сколько пряжи-компаньона в одну нить.</li><li><b>Образец обязателен.</b> Распускать такое полотно ещё труднее, чем мохер.</li><li><b>Носка и стирка.</b> Поверх топа или рубашки. Стирка руками, наизнанку, без выкручивания и утюга.</li><li><b>Конструкция.</b> Жилет с проймами вяжется снизу вверх: по кругу до подмышек, дальше перед и спинка отдельно. Плечо шириной 6–7 см лежит на месте и не спадает.</li></ul>`)
}
