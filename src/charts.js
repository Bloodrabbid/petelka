function closeEdge(p,n,m){
main.innerHTML=title(2,'Закрытие края')+`<div class="card stack"><h2>${icon('check')}${m} из ${m} рядов</h2><p>На спице ${n} петель. Закройте их свободно, провязывая по узору следующего ряда. ${repeatFor(m+1)}</p>${next('Урок закрытия петель','learn(3)')}${btn('Край закрыт','state().closed=true;go(2)','outline')}${btn('Вернуться к ряду','state().done=false;go(2)','link')}</div>`
}
function markFull(){
let {r,max}=current()
popup('Отметить все петли?',`<p>Счётчик покажет ${max} из ${max}. Вы сможете проверить количество перед переходом дальше.</p>${next('Отметить все','fillCurrent()')}${btn('Отмена','dialog.close()','link')}`)
}
function fillCurrent(){let {p,max}=current();p.beforeFill=[p.i,p.lift||0];p.i=max;p.lift=0;dialog.close();work()}
function legend(){
return '<div class="legend">'+(mode?knitShort.slice(0,3):short).map((t,j)=>btn((mode?'<b class="glyph">'+['○','│','─'][j]+'</b>':symbol(j))+t,'learn('+j+')','link','aria-label="'+(mode?knitNames:names)[j]+'"')).join('')+'</div>'
}
function reference(){
stopPlayer()
let n=mode?8:9,m=mode?4:5
popup(patterns[mode],`<p>Начните снизу и следуйте стрелкам. Нажмите на клетку, чтобы узнать, что вязать.</p>
<div class="reference"><div class="chart" tabindex="0"><div style="position:relative"><canvas style="position:sticky;top:0;left:0"></canvas></div></div></div>
<div class="guideChoice">${legend()}${btn('Крупнее','zoomMap()','link','id="zoom"')}</div>
<div id="cellHint" aria-live="polite"></div>
<p class="small">${mode?'На примере '+n+' петель. Знаки обозначают действия на текущей стороне. '+(mode===1?'Повторяйте ряды 1–4.':repeatFor(1)):'Пример на 9 столбиках. Три овала друг над другом — подъём. После первого ряда повторяйте ряды 2 и 3.'}</p>`)
dialog.classList.add('atlas')
dialog.onclose=()=>{dialog.classList.remove('atlas');dialog.onclose=null}
bigMap=false
paintGrid(dialog.querySelector('.chart'),{n,m,r:-1,i:-1},true)
describe(1,0,n)
}
let bigMap=false
function zoomMap(){
bigMap=!bigMap;$('#zoom').textContent=bigMap?'Мельче':'Крупнее'
paintGrid(dialog.querySelector('.chart'),{n:mode?8:9,m:mode?4:5,r:-1,i:-1},true)
}
function describe(row,j,n){
let k=mode?knitKind(row,j):stitch(row,j,n)
let label=(mode?knitNames:names)[k]
if(!mode&&j===0&&row){label=row===1?'Три пропущенные петли вместо первого столбика':'Три воздушные петли подъёма';k=0}
if(!mode&&row>1&&j===n-1)label+=' в верх подъёма'
let title=(row?'Ряд '+row:mode?'Набор':'Цепочка')+' · петля '+(j+1)
let content=`<div class="stack"><b>${label}</b>${btn(icon('play',18)+'Показать приём','learn('+k+')','outline')}</div>`
if(dialog.open&&$('#cellHint'))$('#cellHint').innerHTML='<div class="small">'+title+'</div>'+content
else popup(title,content)
}
function drawChart(){
let el=main.querySelector('.chart')
if(el)paintGrid(el,current(),false)
if(dialog.open&&dialog.querySelector('.chart'))paintGrid(dialog.querySelector('.chart'),{n:mode?8:9,m:mode?4:5,r:-1,i:-1},true)
}
function paintGrid(el,{n,m,r,i,lift=0,end=false},preview){
let can=el.querySelector('canvas'),box=can.parentNode,cols=mode?n:n+2,bar=39
let cw=preview?(bigMap?45:Math.min(46,Math.floor((el.clientWidth-bar)/cols))):33
let ch=preview&&!bigMap?36:42,W=cols*cw+bar,H=(m+1)*ch,px=Math.min(devicePixelRatio,2)
box.style.width=W+'px';box.style.height=H+'px'
let w=Math.min(W,el.clientWidth),h=Math.min(H,el.clientHeight)
can.width=w*px;can.height=h*px;can.style.width=w+'px';can.style.height=h+'px'
let ctx=can.getContext('2d'),selected=null
function col(row,j){
if(mode)return !row||row%2?n-1-j:j
// Center the first three skipped chain links under the turning edge.
if(row===0)return n+1-j
return row%2?n-1-j:j
}
el.scrollLeft=preview?W-w:col(r,i-Number(end))*cw-w/2+bar+cw/2
el.scrollTop=preview?H-h:(m-r)*ch-Math.floor((h/ch-1)/2)*ch
function paint(){
let left=el.scrollLeft,top=el.scrollTop
ctx.setTransform(px,0,0,px,-left*px,-top*px);ctx.clearRect(left,top,w,h)
for(let b=Math.floor(top/ch);b<=Math.min(m,Math.floor((top+h)/ch));b++){
let row=m-b
for(let a=Math.floor(left/cw);a<=Math.min(cols-1,Math.floor((left+w-bar)/cw));a++){
let j=col(row,a)
if(row&&(j<0||j>=n))continue
let k=mode?knitKind(row,j):stitch(row,j,n),active=preview?(selected?row===selected.row&&j===selected.j:row===1&&!j):row===r&&j===i,done=row<r||row===r&&j<i
ctx.save();ctx.translate(bar+a*cw,b*ch)
ctx.fillStyle=active?'#b54e28':row===r?'#d9eee0':done?'#e9f3ea':k===2?'#f6e6d5':'#fffdfa';ctx.fillRect(0,0,cw,ch)
ctx.strokeStyle='#ded8c8';ctx.lineWidth=.9;ctx.strokeRect(0,0,cw,ch)
ctx.translate(cw/2,ch/2)
ctx.scale(Math.min(1,cw/26,ch/41),Math.min(1,cw/26,ch/41))
ctx.lineWidth=2.3;ctx.lineCap='round';ctx.strokeStyle=active?'white':done?'#689384':k===2?'#984320':'#23594d'
if(!k||(!mode&&row===1&&j===0)){
for(let q=0;q<(row?3:1);q++){ctx.beginPath();ctx.ellipse(0,row?q*11-11:0,8,4,0,0,Math.PI*2);ctx.stroke();if(active&&row&&q>=3-lift){ctx.fillStyle='#fff';ctx.fill()}}
}else if(mode){
ctx.beginPath();ctx.moveTo(k===1?0:-8,k===1?-11:0);ctx.lineTo(k===1?0:8,k===1?11:0);ctx.stroke()
}else{ctx.beginPath();ctx.moveTo(-7,-13);ctx.lineTo(7,-13);ctx.moveTo(-5,0);ctx.lineTo(5,-6);ctx.moveTo(0,-13);ctx.lineTo(0,k===2?9:14);if(k===2)ctx.bezierCurveTo(-12,22,-10,0,0,9);ctx.stroke()}
ctx.restore()
}
ctx.fillStyle=row===r?'#255f53':'#f6f2e9';ctx.fillRect(left,b*ch,bar,ch)
ctx.fillStyle=row===r?'white':'#423e33';ctx.font='bold 13px Arial';ctx.textBaseline='middle';ctx.textAlign='center'
ctx.fillText((row||'•')+(row&&!(row%2)?' →':' ←'),left+bar/2,b*ch+ch/2,34)
}
}
can.onclick=e=>{
let rect=can.getBoundingClientRect(),x=e.clientX-rect.left
if(x<bar)return
let row=m-Math.floor((e.clientY-rect.top+el.scrollTop)/ch),j=col(row,Math.floor((x+el.scrollLeft-bar)/cw))
if(j<0||j>=(row?n:cols)||row<0||row>m)return
if(preview){selected={row,j};paint()}
describe(row,j,n)
}
el.onscroll=paint;paint()
}
window.addEventListener('resize',drawChart)
