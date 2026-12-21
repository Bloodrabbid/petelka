// Мои схемы: чужая схема превращается в пошаговый проект.
// Схемы, прогресс и ключ нейросети хранятся только в этом браузере.
let mine={cur:'',list:[]}
try{let saved=JSON.parse(localStorage.getItem('petelka.mine'));if(saved&&Array.isArray(saved.list))mine=saved}catch{}
let draft=null,aborter=null
const up={tab:0,imgs:[],pdfText:'',text:'',code:'',size:'',busy:false,loading:false,err:'',raw:'',note:''}
const unitForms={rep:['повтор','повтора','повторов'],row:['ряд','ряда','рядов'],round:['круг','круга','кругов'],st:['петля','петли','петель'],time:['раз','раза','раз']}
function mineKeep(){try{localStorage.setItem('petelka.mine',JSON.stringify(mine));return true}catch{return false}}
const mineItem=()=>mine.list.find(x=>x.id===mine.cur)
const mineTool=()=>mode===MINE?mineItem()?.p.tool||'':''
const stepTotal=p=>p.stages.reduce((a,g)=>a+g.steps.length,0)
function mineProgress(x){
let before=x.p.stages.slice(0,x.st.stage|0).reduce((a,g)=>a+g.steps.length,0),total=stepTotal(x.p)
return {done:x.st.finished?total:Math.min(total,before+(x.st.step|0)),total}
}

// ---------- Формат схемы ----------
const cut=(x,n)=>typeof x==='string'||typeof x==='number'?String(x).replace(/\s+/g,' ').trim().slice(0,n):''
const cutLong=(x,n)=>typeof x==='string'||typeof x==='number'?String(x).replace(/\r/g,'').replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim().slice(0,n):''
function normUnit(u){
u=String(u??'').toLowerCase()
return /^(row|ряд)/.test(u)?'row':/^(round|rnd|круг)/.test(u)?'round':/^(st|пет)/.test(u)?'st':/^(time|раз)/.test(u)?'time':'rep'
}
function normStep(x,i){
if(typeof x==='string')x={big:x}
if(!x||typeof x!=='object'||Array.isArray(x))return null
let big=cut(x.big??x.text??x.instruction??x.do,400),d=cutLong(x.d??x.explain??x.description??x.how,1500)
if(!big&&d){big=cut(d,400);d=''}
if(!big)return null
let step={t:cut(x.t??x.title??x.name,80)||'Шаг '+(i+1),big}
if(d)step.d=d
let c=x.count,wide=c&&typeof c==='object',n=Math.round(Number(wide?c.n??c.total:c))
if(n>1&&n<=2000)step.count={n,unit:normUnit(wide?c.unit:x.unit)}
else if(x.tally)step.tally=normUnit(x.tally===true?x.unit:x.tally)==='round'?'round':'row'
let tip=Array.isArray(x.tip)?x.tip.map(v=>cut(v,400)).filter(Boolean):[cut(x.tip,400)].filter(Boolean)
if(tip.length)step.tip=tip.length>1?[cut(tip[0],60),tip.slice(1).join(' ').slice(0,400)]:['Совет',tip[0]]
for(const [k,len] of [['check',200],['warn',300]]){let v=cut(x[k],len);if(v)step[k]=v}
return step
}
const textList=(x,len,max)=>(Array.isArray(x)?x:typeof x==='string'?x.split('\n'):[]).map(v=>cut(typeof v==='object'&&v?v.text??v.t:v,len)).filter(Boolean).slice(0,max)
function guessTool(p){
let all=JSON.stringify(p).toLowerCase(),hits=re=>(all.match(re)||[]).length
return hits(/спиц|лиц\.|изн\.|лицев|изнаноч|k2tog|purl|knit|накид/g)>hits(/крюч|сбн|ссн|столбик|воздушн|crochet|амигуруми/g)?'needles':'hook'
}
// Accepts a pattern from a link, a file or a neural network and returns a clean copy.
function normPattern(raw){
if(typeof raw==='string'){try{raw=JSON.parse(raw)}catch{return {error:'Это не похоже на код схемы.'}}}
if(raw&&typeof raw.pattern==='object'&&raw.pattern)raw=raw.pattern
if(!raw||typeof raw!=='object'||Array.isArray(raw))return {error:'Это не похоже на код схемы.'}
let groups=Array.isArray(raw.stages)?raw.stages:Array.isArray(raw.steps)?[{name:'Вязание',steps:raw.steps}]:[]
let stages=groups.slice(0,60).map((g,i)=>{
if(Array.isArray(g))g={steps:g}
let steps=(Array.isArray(g?.steps)?g.steps:[]).slice(0,400).map(normStep).filter(Boolean)
return {name:cut(g?.name??g?.title,60)||'Часть '+(i+1),steps}
}).filter(g=>g.steps.length)
if(!stages.length)return {error:'В схеме не нашлось ни одного шага.'}
let p={v:1,title:cut(raw.title??raw.name,90)||'Схема без названия',tool:/need|knit|спиц/i.test(raw.tool)?'needles':/hook|croch|крюч/i.test(raw.tool)?'hook':'',stages}
for(const [k,len] of [['summary',300],['size',120],['gauge',160],['source',120]]){let v=cut(raw[k],len);if(v)p[k]=v}
let goods=(Array.isArray(raw.materials)?raw.materials:[]).map(m=>typeof m==='object'&&m?{t:cut(m.t??m.name,80),d:cut(m.d??m.note,200)}:{t:cut(m,120),d:''}).filter(m=>m.t).slice(0,30)
if(goods.length)p.materials=goods
let pairs=Array.isArray(raw.abbr)?raw.abbr:raw.abbr&&typeof raw.abbr==='object'?Object.entries(raw.abbr):[]
pairs=pairs.map(a=>Array.isArray(a)?[cut(a[0],24),cut(a[1],240)]:a&&typeof a==='object'?[cut(a.k??a.short,24),cut(a.v??a.full,240)]:['','']).filter(a=>a[0]&&a[1]).slice(0,80)
if(pairs.length)p.abbr=pairs
for(const k of ['notes','doubts']){let list=textList(raw[k],500,30);if(list.length)p[k]=list}
if(!p.tool)p.tool=guessTool(p)
return {p,total:stepTotal(p)}
}

// ---------- Код и ссылка ----------
function b64u(bytes){
let text=''
for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192))
return btoa(text).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function unb64u(text){
text=text.replaceAll('-','+').replaceAll('_','/')
let bin=atob(text+'==='.slice((text.length+3)%4)),out=new Uint8Array(bin.length)
for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i)
return out
}
const squeeze=(bytes,Stream)=>new Response(new Blob([bytes]).stream().pipeThrough(new Stream('deflate-raw'))).arrayBuffer()
async function packPattern(p){
let bytes=new TextEncoder().encode(JSON.stringify(p))
if('CompressionStream' in window)try{return 'z.'+b64u(new Uint8Array(await squeeze(bytes,CompressionStream)))}catch{}
return 'j.'+b64u(bytes)
}
async function unpackPattern(code){
code=String(code).trim()
let m=code.match(/[#&?]add=([^&\s]+)/)
if(m)code=decodeURIComponent(m[1])
if(code.startsWith('{'))return code
let kind=code.slice(0,2),bytes=unb64u(code.slice(2))
if(kind==='j.')return new TextDecoder().decode(bytes)
if(kind!=='z.')throw 'bad'
if(!('DecompressionStream' in window))throw 'old'
return new TextDecoder().decode(await squeeze(bytes,DecompressionStream))
}
async function mineCodeIn(code){
up.err=up.raw=''
let json
try{json=await unpackPattern(code)}catch(e){up.err=e==='old'?'Этот браузер не умеет распаковывать такую ссылку. Обновите браузер.':'Код не читается. Скопируйте ссылку целиком.';return false}
let res=normPattern(json)
if(res.error){up.err=res.error;return false}
draft={p:res.p,total:res.total,src:[],from:'code'}
return true
}
async function mineCode(){
if(!up.code.trim()){up.err='Вставьте ссылку или код схемы.';return mineHome()}
if(await mineCodeIn(up.code))up.code=''
mineHome();window.scrollTo(0,0)
}
async function mineCodeFile(file){
if(!file)return
try{up.code=(await file.text()).slice(0,2e6)}catch{up.err='Не удалось прочитать файл.';return mineHome()}
mineCode()
}
// A link like …/petelka/#add=… opens the pattern for review.
async function mineHash(){
let m=location.hash.match(/^#add=(.+)$/)
if(!m)return
try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
up.tab=2
await mineCodeIn(m[1])
if(dialog.open)dialog.close()
if(mode!==MINE)changeMode(MINE,true);else show(0)
}
window.addEventListener('hashchange',mineHash)
setTimeout(mineHash,0)

// ---------- Оригиналы: картинки лежат отдельно от текста схемы ----------
const goodImage=src=>typeof src==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(src)
async function origDo(rw,fn){
try{
let db=await new Promise((ok,no)=>{let r=indexedDB.open('petelka',1);r.onupgradeneeded=()=>r.result.createObjectStore('orig');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})
return await new Promise((ok,no)=>{let tx=db.transaction('orig',rw),rq=fn(tx.objectStore('orig'));tx.oncomplete=()=>{db.close();ok(rq.result)};tx.onerror=tx.onabort=()=>{db.close();no(tx.error)}})
}catch{return null}
}
const origPut=(id,v)=>origDo('readwrite',st=>st.put(v,id)),origGet=id=>origDo('readonly',st=>st.get(id)),origDel=id=>origDo('readwrite',st=>st.delete(id))
function gallery(list){
list=(list||[]).filter(goodImage)
return list.length?`<div class="origs">${list.map((src,i)=>`<img src="${src}" alt="Страница ${i+1}" onclick="this.classList.toggle('zoomed')">`).join('')}</div><p class="small">Нажмите на картинку, чтобы увеличить.</p>`:'<p>Оригинал не сохранился на этом устройстве.</p>'
}
async function mineOrig(){let x=mineItem();if(x)popup('Оригинал',gallery(await origGet(x.id)))}
function mineZoom(i){let list=draft?draft.src:up.imgs.map(x=>x.src);popup('Оригинал',gallery([list[i]]))}

// ---------- Нейросеть: любой сервис с адресом в формате OpenAI ----------
const aiPresets=[
['Z.ai','https://api.z.ai/api/paas/v4','glm-4.6v-flash','z.ai','Бесплатная модель GLM, которая читает картинки.'],
['OpenRouter','https://openrouter.ai/api/v1','openrouter/free','openrouter.ai','Бесплатные модели разных фирм, до 50 запросов в день.'],
['Свой','','','','Любой сервис с адресом в формате OpenAI, который принимает запросы прямо с сайтов.']]
// Only services that answer requests sent straight from a web page are listed.
const CUSTOM=aiPresets.length-1
let ai={preset:0,base:aiPresets[0][1],model:aiPresets[0][2],key:''}
try{Object.assign(ai,JSON.parse(localStorage.getItem('petelka.ai'))||{})}catch{}
for(const k of ['base','model','key'])if(typeof ai[k]!=='string')ai[k]=''
if(!aiPresets[ai.preset])ai.preset=CUSTOM
function aiKeep(){try{localStorage.setItem('petelka.ai',JSON.stringify(ai))}catch{}}
const aiReady=()=>!!(ai.key.trim()&&ai.base.trim()&&ai.model.trim())
const AI_PROMPT=`Ты помогаешь начинающей вязальщице. На входе схема или описание вязания: текст, фото или страницы PDF, на любом языке. Преврати её в пошаговую инструкцию на русском языке. Верни только JSON, без пояснений и без markdown.

Формат ответа:
{"title":"название изделия","tool":"hook или needles","summary":"одно предложение о том, что получится","size":"готовый размер","gauge":"плотность вязания","materials":[{"t":"что нужно","d":"сколько и какое"}],"abbr":[["сокращение","расшифровка простыми словами"]],"notes":["с чего начать и общие советы"],"doubts":["что не удалось прочитать уверенно"],"stages":[{"name":"название части изделия","steps":[{"t":"Ряд 1","big":"что вязать, коротко, как в схеме","d":"объяснение для новичка: что делать и куда вводить крючок или спицу","count":6,"unit":"rep","check":"сколько петель должно получиться","tip":"совет","warn":"что здесь неясно"}]}]}

Правила:
1. Один шаг — это один ряд или круг. Одинаковые ряды подряд объедини в один шаг: "t":"Ряды 5–12" и "tally":"row", для кругов "tally":"round".
2. Если часть ряда повторяется N раз, поставь "count":N и "unit":"rep".
3. Числа петель и рядов переноси точно. Ничего не придумывай. Если значок, число или строка читаются неуверенно, напиши об этом в "warn" этого шага и в "doubts".
4. Если в схеме несколько размеров, бери числа только для размера пользователя. Если размер не назван, возьми первый и напиши об этом в "doubts".
5. Схему из значков читай по рядам снизу вверх. В поворотных рядах нечётные читаются справа налево, чётные слева направо. Круговые ряды читаются справа налево.
6. "big" не длиннее 200 знаков, "d" из одного–трёх предложений. Иностранные термины переведи на русский.
7. Поля, для которых нет данных, не включай.`
function aiMessages(text,imgs,size){
let ask='Разбери эту схему вязания.'+(size?' Мой размер: '+size+'.':'')+(text?'\n\nТекст схемы:\n'+text.slice(0,40000):'')
return [{role:'system',content:AI_PROMPT},{role:'user',content:imgs.length?[{type:'text',text:ask},...imgs.map(url=>({type:'image_url',image_url:{url}}))]:ask}]
}
async function aiCall(messages,signal,extra={}){
let base=ai.base.trim().replace(/\/+$/,'')
if(!/^https:\/\/[^/]|^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(base))throw {kind:'setup',text:'Адрес сервиса должен начинаться с https://'}
if(!ai.model.trim())throw {kind:'setup',text:'Впишите название модели.'}
let res
try{res=await fetch(base+'/chat/completions',{method:'POST',signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+(ai.key.trim()||'none')},body:JSON.stringify({model:ai.model.trim(),messages,temperature:.2,...extra})})}
catch(e){throw {kind:signal?.aborted?'abort':'net'}}
let body='',data=null
try{body=await res.text();data=JSON.parse(body)}catch{}
if(!res.ok)throw {kind:'http',status:res.status,text:cut(data?.error?.message??data?.message??data?.msg??body,300)}
let choice=data?.choices?.[0],content=choice?.message?.content
if(Array.isArray(content))content=content.map(x=>typeof x==='string'?x:x?.text||'').join('')
if(typeof content!=='string'||!content.trim())throw {kind:'empty',text:cut(data?.error?.message,300)}
return {content,cutOff:choice.finish_reason==='length'}
}
// Explains a failed request in plain words. Returns HTML.
function aiWhy(e){
let said=e.text?`<small>Ответ сервиса: ${esc(e.text)}</small>`:'',c=e.status
if(e.kind==='setup')return esc(e.text)
if(e.kind==='abort')return 'Разбор остановлен.'
if(e.kind==='net')return 'Сервис не ответил. Возможные причины: нет интернета, сервис недоступен из вашей страны или не принимает запросы прямо с сайтов.'
if(e.kind==='empty')return 'Сервис вернул пустой ответ. Попробуйте ещё раз или выберите другую модель.'+said
if(e.kind==='json')return 'Нейросеть ответила не по формату. Попробуйте ещё раз или выберите другую модель.'
return (c===401||c===403?(ai.key.trim()?'Сервис не принял ключ. Проверьте, что он вписан целиком и ещё действует.':'Сервис отвечает. Теперь впишите ключ.'):c===402?'Для этой модели на счету сервиса нет средств. Выберите бесплатную модель.':c===404?'Сервис не нашёл такую модель или адрес. Проверьте оба поля.':c===413?'Схема слишком большая для одного запроса. Оставьте меньше страниц.':c===429?'Лимит запросов исчерпан. Подождите и попробуйте снова.':c>=500?'Сервис сейчас не работает. Попробуйте позже.':'Сервис не принял запрос. Возможно, модель не умеет читать картинки.')+said
}
// Models wrap JSON in prose or code fences and sometimes stop midway.
function mendJson(text){
let stack=[],str=false,slash=false,safe=0,keep=null
for(let i=0;i<text.length;i++){
let c=text[i]
if(str){if(slash)slash=false;else if(c==='\\')slash=true;else if(c==='"')str=false;continue}
if(c==='"')str=true
else if(c==='{'||c==='[')stack.push(c)
else if(c==='}'||c===']'){
stack.pop()
if(!stack.length)return [text.slice(0,i+1),false]
if(stack[stack.length-1]==='['){safe=i+1;keep=stack.slice()}
}
}
return [keep?text.slice(0,safe)+keep.reverse().map(c=>c==='{'?'}':']').join(''):'',true]
}
function pullJson(text){
text=text.replace(/<think>[\s\S]*?<\/think>/gi,'')
let from=text.indexOf('{')
if(from<0)return null
let body=text.slice(from)
let whole=body.slice(0,body.lastIndexOf('}')+1),[fixed,partial]=mendJson(body)
// Tries the answer as it is, then without trailing commas, then cut back to the last whole step.
for(const [t,cutOff] of [[whole,false],[whole.replace(/,\s*([}\]])/g,'$1'),false],[fixed,partial],[fixed.replace(/,\s*([}\]])/g,'$1'),partial]]){
if(t)try{return {raw:JSON.parse(t),partial:cutOff}}catch{}
}
return null
}
function aiSet(k,v){ai[k]=v;if(k==='base'&&ai.preset<CUSTOM&&v.trim()!==aiPresets[ai.preset][1])ai.preset=CUSTOM;aiKeep()}
function aiPick(i){
ai.preset=i
if(i<CUSTOM){ai.base=aiPresets[i][1];ai.model=aiPresets[i][2]}
aiKeep();aiSetup()
}
function aiPeek(button){
let field=$('#akey'),hidden=field.type==='password'
field.type=hidden?'text':'password';button.textContent=hidden?'Скрыть':'Показать'
}
function aiForget(){ai.key='';aiKeep();aiSetup()}
function aiSetup(){
let p=aiPresets[ai.preset]
popup('Нейросеть для разбора',`<p class="small">Петелька сама схемы не читает. Это делает нейросеть стороннего сервиса по вашему личному ключу.</p>
<div class="tabs aiTabs">${aiPresets.map((x,i)=>btn(x[0],'aiPick('+i+')',i===ai.preset?'on':'','aria-pressed="'+(i===ai.preset)+'"')).join('')}</div>
<p class="small">${p[4]}${p[3]?` Ключ выдают после регистрации на сайте <a href="https://${p[3]}" target="_blank" rel="noopener">${p[3]}</a>.`:''}</p>
<div><label for="akey">Ключ</label><div class="secret"><input id="akey" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="300" value="${esc(ai.key)}" placeholder="Вставьте ключ" oninput="aiSet('key',this.value)">${btn('Показать','aiPeek(this)','link')}</div></div>
<details${ai.preset===CUSTOM?' open':''}><summary>${icon('pen',20)}&#8203;Адрес и модель${icon('down',19)}</summary><div class="stack">
<div><label for="abase">Адрес сервиса</label><input id="abase" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="200" value="${esc(ai.base)}" placeholder="https://…/v1" oninput="aiSet('base',this.value)"></div>
<div><label for="amodel">Модель</label><input id="amodel" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120" value="${esc(ai.model)}" placeholder="Название модели" oninput="aiSet('model',this.value)"></div>
<p class="small">Для фото и PDF модель должна уметь читать картинки.</p>${btn(icon('search',17)+'Подобрать бесплатную модель','aiModels()','link')}</div></details>
<div id="aiState" aria-live="polite"></div>
${btn(icon('check',18)+'Проверить связь','aiPing()','outline wide')}
${next('Готово','dialog.close();render()')}
<p class="small">Ключ хранится только в этом браузере. В код сайта он не попадает. Вместе со схемой он уходит только в выбранный сервис.${ai.key?' '+btn('Стереть ключ','aiForget()','link inline'):''}</p>`)
}
// Free models come and go, so the list is asked from the service itself.
let aiList=[]
async function aiModels(){
let box=$('#aiState')
box.innerHTML='<p class="small">Загружаю список моделей…</p>'
let html='<p class="warn">Список моделей не загрузился.</p>'
try{
let base=ai.base.trim().replace(/\/+$/,'')
if(!/^https:\/\/[^/]|^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(base))throw 0
let all=(await (await fetch(base+'/models')).json()).data,priced=all.filter(m=>m&&m.pricing)
let list=priced.filter(m=>+m.pricing.prompt===0&&+m.pricing.completion===0&&m.architecture?.input_modalities?.includes('image')).slice(0,12)
aiList=list.map(m=>cut(m.id,120))
html=list.length?'<p class="small">Бесплатные модели, которые читают картинки. Нажмите, чтобы выбрать:</p><div class="modelList">'+list.map((m,i)=>btn(esc(cut(m.name||m.id,70)),'aiModel('+i+')','outline')).join('')+'</div>':priced.length?'<p class="small">Бесплатных моделей с чтением картинок у сервиса сейчас нет.</p>':'<p class="small">Сервис не сообщает, какие модели бесплатные. Посмотрите на его сайте.</p>'
}catch{}
if($('#aiState'))$('#aiState').innerHTML=html
}
function aiModel(i){
ai.model=aiList[i];aiKeep();aiSetup()
$('dialog details').open=true
$('#aiState').innerHTML='<p class="fine">'+icon('check',17)+'Модель выбрана: '+esc(ai.model)+'</p>'
}
async function aiPing(){
$('#aiState').innerHTML='<p class="small">Проверяю связь…</p>'
let html='<p class="fine">'+icon('check',17)+'Всё работает: сервис ответил.</p>',stop=new AbortController,timer=setTimeout(()=>stop.abort(),30000)
try{await aiCall([{role:'user',content:'Ответь одним словом: да'}],stop.signal,{max_tokens:16})}
catch(e){if(e.kind!=='empty')html=`<p class="${e.kind==='http'&&(e.status===401||e.status===403)&&!ai.key.trim()?'fine':'warn'}">${e.kind==='abort'?'Сервис не ответил за полминуты.':aiWhy(e)}</p>`}
clearTimeout(timer)
if($('#aiState'))$('#aiState').innerHTML=html
}

// ---------- Загрузка файлов ----------
function pushImg(src,label){if(up.imgs.length<20)up.imgs.push({src,label,on:up.imgs.filter(x=>x.on).length<8})}
async function addImage(file){
let pic
try{pic=await createImageBitmap(file)}catch{
pic=await new Promise((ok,no)=>{let img=new Image,url=URL.createObjectURL(file);img.onload=()=>{URL.revokeObjectURL(url);ok(img)};img.onerror=()=>{URL.revokeObjectURL(url);no()};img.src=url})
}
let k=Math.min(1,1600/Math.max(pic.width,pic.height)),c=document.createElement('canvas')
c.width=Math.max(1,Math.round(pic.width*k));c.height=Math.max(1,Math.round(pic.height*k))
let ctx=c.getContext('2d')
ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(pic,0,0,c.width,c.height)
pushImg(c.toDataURL('image/jpeg',.85),'Фото '+(up.imgs.length+1))
}
// The PDF reader is big, so it loads only when a PDF is chosen.
let pdfLib=null
async function loadPdf(){
if(pdfLib)return pdfLib
if(location.protocol==='file:')throw 'local'
let lib=await import(new URL('vendor/pdfjs/pdf.min.mjs',document.baseURI).href)
lib.GlobalWorkerOptions.workerSrc=new URL('vendor/pdfjs/pdf.worker.min.mjs',document.baseURI).href
return pdfLib=lib
}
async function addPdf(file){
let lib=await loadPdf(),root=new URL('vendor/pdfjs/',document.baseURI).href
let doc=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),cMapUrl:root+'cmaps/',cMapPacked:true,standardFontDataUrl:root+'standard_fonts/',wasmUrl:root+'wasm/',iccUrl:root+'iccs/'}).promise,pages=Math.min(doc.numPages,12)
for(let n=1;n<=pages;n++){
let page=await doc.getPage(n),found=await page.getTextContent()
let text=found.items.map(x=>(x.str||'')+(x.hasEOL?'\n':' ')).join('').replace(/[ \t]+/g,' ').replace(/ ?\n ?/g,'\n').trim()
if(text)up.pdfText=(up.pdfText+'\n\n[Страница '+n+']\n'+text).trim().slice(0,60000)
let base=page.getViewport({scale:1}),view=page.getViewport({scale:Math.min(2.5,1600/Math.max(base.width,base.height))}),c=document.createElement('canvas')
c.width=Math.ceil(view.width);c.height=Math.ceil(view.height)
await page.render({canvasContext:c.getContext('2d'),canvas:c,viewport:view}).promise
pushImg(c.toDataURL('image/jpeg',.85),'Стр. '+n)
}
if(doc.numPages>pages)up.note=`В файле ${doc.numPages} страниц, взяты первые ${pages}.`
}
async function mineFiles(files){
up.err=up.raw='';up.loading=true;mineHome()
for(const f of [...files].slice(0,12)){
try{
if(f.type==='application/pdf'||/\.pdf$/i.test(f.name))await addPdf(f)
else if(f.type.startsWith('image/')||/\.(jpe?g|png|webp|heic|gif)$/i.test(f.name))await addImage(f)
else up.err='Файл «'+esc(f.name)+'» не подходит. Нужны фото или PDF.'
}catch(e){up.err=e==='local'?'PDF читается только на сайте. Откройте Петельку в интернете или загрузите скриншоты страниц.':'Не удалось прочитать файл «'+esc(f.name)+'».'}
}
up.loading=false
if(mode===MINE&&!s.page&&!draft)mineHome()
}
function mineToggle(i){up.imgs[i].on=!up.imgs[i].on;mineHome()}
function mineClear(){up.imgs=[];up.pdfText=up.note=up.err=up.raw='';if(mode===MINE&&!s.page&&!draft)mineHome()}
function mineTab(i){up.tab=i;up.err=up.raw='';mineHome()}

// ---------- Разбор ----------
async function mineParse(kind){
let imgs=kind==='files'?up.imgs.filter(x=>x.on).map(x=>x.src):[],text=kind==='files'?up.pdfText:up.text.trim()
if(!imgs.length&&!text){up.err=kind==='files'?'Добавьте фото или PDF схемы.':'Вставьте текст схемы.';return mineHome()}
up.busy=true;up.err=up.raw='';mineHome()
aborter=new AbortController
let timer=setTimeout(()=>aborter?.abort(),240000)
try{
let ask=list=>aiCall(aiMessages(text,list,up.size.trim()),aborter.signal),answer
try{answer=await ask(imgs)}catch(e){
// Some services take pictures as bare base64, without the data: prefix.
if(!imgs.length||e.kind!=='http'||![400,422].includes(e.status))throw e
answer=await ask(imgs.map(src=>src.slice(src.indexOf(',')+1)))
}
let {content,cutOff}=answer,got=pullJson(content),res=got&&normPattern(got.raw)
if(!res||res.error){up.raw=content;throw {kind:'json'}}
draft={p:res.p,total:res.total,src:imgs,from:'ai',partial:!!(got.partial||cutOff)}
}catch(e){up.err=aiWhy(e)}
clearTimeout(timer);up.busy=false;aborter=null
if(mode===MINE&&!s.page){mineHome();if(draft)window.scrollTo(0,0)}
}
function mineStop(){aborter?.abort()}
// Splits a plain text into rows without a neural network.
function splitPlain(text){
const row=/^((?:ряды?|круги?|кр\.|р\.|rows?|rnds?|rounds?|r(?=\s*\d))\s*№?\s*\d+(?:\s*[-–—и,]\s*\d+)*|\d+(?:\s*[-–—]\s*\d+)?\s*(?:-?[йяе]{1,2})?\s*(?:ряды?|круги?|р\.|кр\.))\s*[:.)–—-]?\s*(.*)$/i,item=/^(\d+)\s*[.):]\s+(.+)$/
let stages=[],cur=null,step=null,head='',notes=[],title=''
const open=name=>{cur={name,steps:[]};stages.push(cur)}
for(const line of text.replace(/\r/g,'').split('\n').map(x=>x.trim())){
if(!line){step=null;continue}
let m=line.match(row),n=!m&&line.match(item)
if(!title&&!m&&!n&&!stages.length&&!notes.length&&!head&&line.length<=70){title=line;continue}
if(m||n){
if(head||!cur){open(head||'Вязание');head=''}
let t=m?m[1].replace(/\s+/g,' '):'Ряд '+n[1],rest=(m?m[2]:n[2])||'по описанию'
step={t:t[0].toUpperCase()+t.slice(1),big:rest.slice(0,400)}
if(rest.length>400)step.d=rest.slice(400)
if(/\d\s*[-–—]\s*\d/.test(t))step.tally=/круг|rnd|round/i.test(t)?'round':'row'
let times=rest.match(/\)\s*[*×xх]\s*(\d+)|повторит\S*\s+(\d+)\s+раз|[*×]\s*(\d+)\s*раз/i),sum=rest.match(/[\[(=]\s*(\d+)\s*(?:п\.?|пет\S*|sts?)?\s*[\])]?\s*\.?$/i)
if(times&&!step.tally)step.count=+(times[1]||times[2]||times[3])
if(sum)step.check='В конце должно быть: '+sum[1]
cur.steps.push(step)
continue
}
if(step){step.d=((step.d||'')+' '+line).trim();continue}
if(head)notes.push(head)
head=line.length<=50&&!/[.;,!?]$/.test(line)?line.replace(/:$/,''):''
if(!head)notes.push(line)
}
if(head)notes.push(head)
if(!stages.length){
// No numbered rows: every paragraph becomes a step.
let parts=text.replace(/\r/g,'').split(/\n\s*\n/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean)
return {title,steps:parts.filter(x=>x!==title).map((x,i)=>({t:'Шаг '+(i+1),big:x.slice(0,400),d:x.slice(400)}))}
}
return {title,notes,stages}
}
function minePlain(){
let text=up.text.trim()
if(!text){up.err='Вставьте текст схемы.';return mineHome()}
let res=normPattern(splitPlain(text))
if(res.error){up.err='Не получилось найти ряды. Проверьте, что каждый ряд начинается с новой строки.';return mineHome()}
up.err=up.raw=''
draft={p:res.p,total:res.total,src:[],from:'plain'}
mineHome();window.scrollTo(0,0)
}

// ---------- Экран «Схемы» ----------
function mineCard(){
let n=mine.list.length
return btn(`<span class="sampleArt art mineArt">${icon('upload',28)}</span><span><b>Мои схемы</b><small>${n?n+' '+plural(n,['схема','схемы','схем'])+'. ':''}Загрузите свою схему и вяжите её по шагам</small></span>`,'changeMode(MINE,true)','project mine')
}
function mineRow(x){
let {done,total}=mineProgress(x)
return btn(`<span class="toolMark">${icon(x.p.tool==='needles'?'needles':'hook',22)}</span><span class="grow"><b>${esc(x.p.title)}</b><small>${done?`Пройдено ${done} из ${total} ${plural(total,['шага','шагов','шагов'])}`:total+' '+plural(total,['шаг','шага','шагов'])+', ещё не начата'}</small><progress value="${done}" max="${total}"></progress></span>${icon('go',20)}`,`mineOpen('${x.id}')`,'card mineItem'+(x.id===mine.cur?' on':''))
}
function mineOpen(id){
mine.cur=id;mineKeep()
let x=mineItem()
go(x&&mineProgress(x).done?2:1)
}
const sizeField=()=>`<div><label for="msize">Мой размер, если в схеме их несколько</label><input id="msize" maxlength="40" value="${esc(up.size)}" placeholder="Например: M или обхват груди 92" oninput="up.size=this.value"></div>`
const needAi=text=>`<div class="tip check">${icon('sparkle',25)}<div><b>Нужна нейросеть</b>${text} Ключ бесплатного сервиса вписывают один раз.<div class="row">${btn('Подключить','aiSetup()','outline')}</div></div></div>`
function paneFiles(){
return `<p class="small">Фото, скриншоты или PDF схемы. За один раз до 8 страниц.</p>
<label class="drop">${icon('image',26)}<b>Выбрать файлы</b><span>фото, скриншот или PDF</span><input type="file" aria-label="Выбрать файлы схемы" accept="image/*,application/pdf,.pdf" multiple onchange="mineFiles(this.files);this.value=''"></label>
${up.loading?'<p class="small">Читаю файлы…</p>':''}
${up.imgs.length?`<div class="thumbs">${up.imgs.map((x,i)=>`<div class="thumb${x.on?'':' off'}">${btn(`<img src="${x.src}" alt="">`,'mineZoom('+i+')','','aria-label="Увеличить: '+esc(x.label)+'"')}${btn(icon(x.on?'check':'close',14)+esc(x.label),'mineToggle('+i+')','pick','aria-pressed="'+x.on+'"')}</div>`).join('')}</div><div class="between"><span class="small">В разбор пойдёт: ${up.imgs.filter(x=>x.on).length}${up.pdfText?' и текст из PDF':''}</span>${btn('Убрать все','mineClear()','link')}</div>`:''}
${up.note?`<p class="small">${esc(up.note)}</p>`:''}
${sizeField()}
${aiReady()?next(icon('sparkle',19)+'Разобрать нейросетью',"mineParse('files')"):needAi('Она прочитает фото или PDF и объяснит каждый шаг.')}`
}
function paneText(){
return `<textarea id="mtext" rows="8" aria-label="Текст схемы" placeholder="Вставьте описание: ряды, круги, сокращения" oninput="up.text=this.value">${esc(up.text)}</textarea>
${aiReady()?sizeField()+next(icon('sparkle',19)+'Разобрать нейросетью',"mineParse('text')"):''}
${btn(icon('rows',18)+'Разложить по рядам без нейросети','minePlain()',aiReady()?'outline wide':'primary')}
${aiReady()?'':`<p class="small">Без нейросети получатся шаги со счётчиками и расшифровкой сокращений, но без объяснений. ${btn('Подключить нейросеть','aiSetup()','link inline')}</p>`}`
}
function paneCode(){
return `<p class="small">Сюда вставляют ссылку или код схемы: от Claude или с другого вашего устройства.</p>
<textarea id="mcode" rows="4" aria-label="Ссылка или код схемы" placeholder="https://…#add=… или код" autocapitalize="off" autocomplete="off" spellcheck="false" oninput="up.code=this.value">${esc(up.code)}</textarea>
${next('Добавить','mineCode()')}
<label class="link fileLink">${icon('upload',17)}Загрузить файл схемы<input type="file" aria-label="Файл схемы" accept=".json,.txt,application/json,text/plain" onchange="mineCodeFile(this.files[0]);this.value=''"></label>`
}
function mineHome(){
if(draft)return mineReview()
let list=mine.list,on=aiReady()
main.innerHTML=`<div class="title"><h1>Мои схемы</h1></div>
<div class="cols mineCols"><div class="stack">
${list.length?`<div class="stack mineList">${list.map(mineRow).join('')}</div>`:''}
<section class="card stack" id="mineAdd">${heading('upload',list.length?'Добавить схему':'Загрузите первую схему')}
${list.length?'':'<p>Купили описание у мастерицы или нашли схему в интернете? Загрузите её, и Петелька разложит её на шаги.</p>'}
<div class="tabs addTabs">${['Фото или PDF','Текст','Код'].map((t,i)=>btn(t,'mineTab('+i+')',i===up.tab?'on':'','aria-pressed="'+(i===up.tab)+'"')).join('')}</div>
${up.busy?`<div class="busy"><i class="spin"></i><div><b>Нейросеть читает схему</b><span>Обычно это занимает до минуты. Не закрывайте страницу.</span></div></div>${btn('Остановить','mineStop()','outline wide')}`:[paneFiles,paneText,paneCode][up.tab]()}
${up.err?`<div class="warn soft" role="alert">${icon('info',18)}<div>${up.err}</div></div>`:''}
${up.raw?`<details class="rawAnswer"><summary>Что ответила нейросеть${icon('down',18)}</summary><pre>${esc(up.raw.slice(0,3000))}</pre></details>`:''}
</section></div>
<aside class="stack"><section class="card stack aiCard">${heading('sparkle','Нейросеть')}
<p class="small">${on?`Подключена: ${esc(aiPresets[ai.preset][0])}, модель ${esc(ai.model)}.`:'Не подключена. Она читает фото и PDF и объясняет каждый шаг.'}</p>
${btn(icon('key',18)+(on?'Настройки':'Подключить'),'aiSetup()','outline wide')}</section>
<section class="card stack how">${heading('bulb','Как это работает')}<ol><li>Загрузите схему: фото, PDF или текст.</li><li>Нейросеть разложит её на части и шаги.</li><li>Сверьте разбор с оригиналом.</li><li>Вяжите: один шаг на экране, счётчики и расшифровка сокращений.</li></ol>
<p class="small">Схемы хранятся только в этом браузере. При разборе нейросетью файл уходит в выбранный сервис.</p></section>
${btn(icon('book',18)+'Словарь сокращений','go(3)','link')}</aside></div>`
}

// ---------- Проверка разбора ----------
function reviewStep(x){
return `<li${x.warn?' class="shaky"':''}><b>${esc(x.t)}</b><span>${esc(x.big)}</span>${x.d?`<small>${esc(x.d)}</small>`:''}${x.count?`<small>Счётчик: ${x.count.n} × ${unitForms[x.count.unit][0]}</small>`:''}${x.check?`<small>Проверка: ${esc(x.check)}</small>`:''}${x.warn?`<em>${icon('info',15)}${esc(x.warn)}</em>`:''}</li>`
}
function mineReview(){
let {p,total,src,from,partial}=draft,shaky=p.stages.reduce((a,g)=>a+g.steps.filter(x=>x.warn).length,0)
main.innerHTML=`<div class="title"><h1>Проверьте разбор</h1></div>
<div class="cols mineCols"><div class="stack">
${partial?`<div class="warn soft" role="alert">${icon('info',18)}<div><b>Ответ нейросети оборвался.</b> Последние шаги могли потеряться. Сверьте конец схемы или разберите её по частям.</div></div>`:''}
${p.doubts?.length?`<section class="card stack doubts">${heading('info','Где нейросеть сомневается')}<ul>${p.doubts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:''}
<section class="card stack">
<div><label for="dtitle">Название</label><input id="dtitle" maxlength="90" value="${esc(p.title)}" oninput="draft.p.title=this.value"></div>
<div><label>Чем вяжем</label><div class="tabs toolTabs">${[['hook','Крючок'],['needles','Спицы']].map(([k,t])=>btn(icon(k,18)+t,`draftTool('${k}')`,p.tool===k?'on':'','aria-pressed="'+(p.tool===k)+'"')).join('')}</div></div>
${p.summary?`<p>${esc(p.summary)}</p>`:''}
<p class="small">${p.stages.length} ${plural(p.stages.length,['часть','части','частей'])}, ${total} ${plural(total,['шаг','шага','шагов'])}${shaky?`, из них ${shaky} с пометкой «сверьте»`:''}</p>
<p id="err" class="warn"></p>
${next('Сохранить в мои схемы','mineAdd()')}${btn('Не сохранять','mineDrop()','link')}
</section>
${p.stages.map((g,i)=>`<details class="card compact reviewStage"${i?'':' open'}><summary>${icon('rows',22)}<span>${esc(g.name)}</span><small>${g.steps.length}</small>${icon('down',19)}</summary><ol class="review">${g.steps.map(reviewStep).join('')}</ol></details>`).join('')}
</div>
<aside class="stack">
${from==='ai'?tip('Нейросеть может ошибиться в числах и значках. Сверьте с оригиналом первые ряды и число петель в конце рядов. Любой шаг потом можно исправить.','Сверьте с оригиналом'):from==='plain'?tip('Текст разложен по рядам как есть, без объяснений. Сокращения в шагах можно нажимать: откроется расшифровка.','Без нейросети'):tip('Схема пришла готовым кодом. Любой шаг потом можно исправить.','Готовая схема')}
${src.length?`<section class="card stack">${heading('image','Оригинал')}<div class="thumbs">${src.map((u,i)=>`<div class="thumb">${btn(`<img src="${u}" alt="">`,'mineZoom('+i+')','','aria-label="Увеличить страницу '+(i+1)+'"')}</div>`).join('')}</div></section>`:''}
</aside></div>`
}
function draftTool(k){draft.p.tool=k;mineReview()}
function mineDrop(){draft=null;mineHome();window.scrollTo(0,0)}
function mineAdd(){
let {p,src}=draft,id=Date.now().toString(36)+Math.random().toString(36).slice(2,6)
p.title=cut(p.title,90)||'Схема без названия'
mine.list.unshift({id,at:Date.now(),p,st:{stage:0,step:0,n:0,tally:0,shop:[]},orig:src.length})
let before=mine.cur
mine.cur=id
if(!mineKeep()){mine.list.shift();mine.cur=before;return $('#err').textContent='Схема не сохранилась: в браузере закончилось место. Удалите ненужные схемы.'}
if(src.length)origPut(id,src)
draft=null;mineClear();up.text=up.size=''
go(1)
}

// ---------- Экран «Обзор» ----------
function mineEmpty(name){
main.innerHTML=`<div class="title"><h1>${name}</h1></div><section class="card stack narrow"><h2>Схема не выбрана</h2><p>Загрузите схему или откройте одну из сохранённых.</p>${next('К моим схемам','go(0)')}</section>`
}
function mineAbout(){
let x=mineItem()
if(!x)return mineEmpty('Обзор')
let p=x.p,own=p.abbr||[],{done,total}=mineProgress(x),facts=[['Инструмент',p.tool==='needles'?'Спицы':'Крючок'],['Размер',p.size],['Плотность',p.gauge],['Источник',p.source],['Шагов',total]].filter(f=>f[1])
main.innerHTML=`<div class="title"><h1>${esc(p.title)}</h1></div>
<div class="cols mineCols"><div class="stack">
<section class="card stack">${p.summary?`<p class="lead">${esc(p.summary)}</p>`:''}
<div class="facts">${facts.map(([k,v])=>`<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>
${next(x.st.finished?'Посмотреть шаги':done?'Продолжить вязать':'Начать вязать','go(2)')}</section>
${p.materials?.length?`<section class="card stack">${heading('bag','Что понадобится')}<div class="checks">${p.materials.map((m,i)=>{let got=x.st.shop?.includes(i);return btn(`<i class="box">${icon('check',15)}</i><span><b>${esc(m.t)}</b>${esc(m.d||'')}</span>`,'mineBuy('+i+')',got?'got':'','role="checkbox" aria-checked="'+!!got+'"')}).join('')}</div></section>`:''}
${p.notes?.length?`<section class="card stack">${heading('bulb','С чего начать')}<ul class="notes">${p.notes.map(n=>`<li>${linkTerms(n,p.tool,own)}</li>`).join('')}</ul></section>`:''}
</div><aside class="stack">
${p.doubts?.length?`<section class="card stack doubts">${heading('info','Сверьте с оригиналом')}<ul>${p.doubts.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></section>`:''}
${own.length?`<section class="card stack">${heading('book','Сокращения схемы')}<table class="miniTable abbr">${own.map(([k,v])=>`<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>${btn('Весь словарь','go(3)','link')}</section>`:''}
${x.orig?btn(icon('image',18)+'Оригинал схемы','mineOrig()','outline wide'):''}
<div class="actions">${btn(icon('copy',17)+'Код схемы','mineShare()','link')}${btn(icon('pen',17)+'Переименовать','mineRename()','link')}${btn(icon('trash',17)+'Удалить','mineDelAsk()','link danger')}</div>
</aside></div>`
}
function mineBuy(i){
let st=mineItem().st
st.shop=st.shop?.includes(i)?st.shop.filter(v=>v!==i):[...(st.shop||[]),i]
mineKeep();mineAbout()
}
function mineAbbr(i){let a=mineItem()?.p.abbr?.[i];if(a)popup(esc(a[0]),`<p>${esc(a[1])}</p><p class="small">Так это сокращение объясняет сама схема.</p>`)}
async function mineShare(){
let x=mineItem(),link=location.origin+location.pathname+'#add='+await packPattern(x.p)
popup('Код схемы',`<p class="small">Откройте эту ссылку на другом устройстве или вставьте её там на вкладке «Код». Счётчики и оригинал не переносятся.</p>
<textarea id="share" rows="5" readonly aria-label="Ссылка на схему" onfocus="this.select()">${esc(link)}</textarea><p id="err" class="small" aria-live="polite"></p>
${next('Скопировать','mineCopy()')}`)
}
async function mineCopy(){
let field=$('#share'),done=false
try{await navigator.clipboard.writeText(field.value);done=true}catch{try{field.select();done=document.execCommand('copy')}catch{}}
$('#err').textContent=done?'Скопировано.':'Не получилось. Выделите текст и скопируйте вручную.'
}
function mineRename(){
popup('Переименовать',`<div><label for="rname">Название</label><input id="rname" maxlength="90" value="${esc(mineItem().p.title)}"></div>${next('Сохранить','mineRenamed()')}`)
}
function mineRenamed(){let x=mineItem(),v=cut($('#rname').value,90);if(v)x.p.title=v;mineKeep();dialog.close();render()}
function mineDelAsk(){popup('Удалить схему?',`<p>«${esc(mineItem().p.title)}» исчезнет с этого устройства вместе со счётчиками и оригиналом.</p>${next('Удалить','mineDel()')}${btn('Отмена','dialog.close()','link')}`)}
function mineDel(){
let id=mine.cur
mine.list=mine.list.filter(x=>x.id!==id);mine.cur=mine.list[0]?.id||''
mineKeep();origDel(id);go(0)
}

// ---------- Экран «Вяжу» ----------
function mineNow(){
let x=mineItem()
if(!x)return {}
let st=x.st,stages=x.p.stages
st.stage=Math.min(Math.max(0,st.stage|0),stages.length-1)
let stage=stages[st.stage]
st.step=Math.min(Math.max(0,st.step|0),stage.steps.length-1)
let step=stage.steps[st.step],total=step.count?.n||0
st.n=Math.min(Math.max(0,st.n|0),total)
return {x,p:x.p,st,stages,stage,step,total,counting:total>0&&st.n<total,final:st.stage===stages.length-1&&st.step===stage.steps.length-1}
}
const shorten=(t,n)=>t.length>n?t.slice(0,n-1).trimEnd()+'…':t
function mineWork(){
let {x,p,st,stages,stage,step,total,counting,final}=mineNow()
if(!x)return mineEmpty('Вяжу')
let own=p.abbr||[],unit=step.count?unitForms[step.count.unit][0]:'',kind=unitForms[step.tally||'row'],size=step.big.length>90?' long':step.big.length>34?' mid':''
let fix=btn(icon('pen',17)+'Исправить шаг','mineEdit()','link')
main.innerHTML=`<div class="between"><div class="title"><h1>${esc(p.title)}</h1></div>${btn(icon('repeat',17)+'Сначала','mineResetAsk()','link')}</div>
${stages.length>1?`<div class="stages" role="tablist" aria-label="Части схемы">${stages.map((g,i)=>btn(`<i>${i<st.stage?icon('check',14):i+1}</i>${esc(g.name)}`,'mineStage('+i+')',i===st.stage?'on':i<st.stage?'done':'',i===st.stage?'aria-current="step"':'')).join('')}</div>`:''}
<div class="cols swWork mineWork"><div class="stack"><section class="card mint stack control">
<div class="between"><span class="pill">${stages.length>1?`Часть ${st.stage+1} из ${stages.length} · `:''}шаг ${st.step+1} из ${stage.steps.length}</span>${x.orig?btn(icon('image',17)+'Оригинал','mineOrig()','link'):''}</div>
<div class="now" aria-live="polite"><h2>${esc(step.t)}</h2><div class="focus${size}">${linkTerms(step.big,p.tool,own)}</div>${step.d?`<p class="explain">${linkTerms(step.d,p.tool,own)}</p>`:''}${step.check?`<p class="checkLine">${icon('check',16)}${esc(step.check)}</p>`:''}</div>
${step.warn?`<div class="warn soft">${icon('info',18)}<div><b>Сверьте с оригиналом.</b> ${esc(step.warn)}</div></div>`:''}
${total?`<div class="between"><b>${counting?'Сейчас '+unit+' '+(st.n+1)+' из '+total:'Готово'}</b><strong class="big">${st.n} / ${total}</strong></div><progress value="${st.n}" max="${total}"></progress>`:''}
${step.tally?`<div class="tally">${btn('−','mineTally(-1)','',(st.tally?'':'disabled ')+'aria-label="Минус один '+kind[0]+'"')}<span><b>${st.tally|0}</b> ${plural(st.tally|0,kind)}</span>${btn('+','mineTally(1)','','aria-label="Плюс один '+kind[0]+'"')}</div>`:''}
${next(counting?'+1 '+unit:final?'Изделие готово':'Шаг готов','mineTap()')}
<div class="between">${btn(icon('undo',18)+'Назад','mineBack()','link',!st.stage&&!st.step&&!st.n?'disabled':'')}${counting?btn('Отметить все','mineFill()','link'):fix}</div>
</section>
<div class="aux">${counting?fix:'<span></span>'}${wakeToggle()}</div></div>
<div class="stack">${step.tip?tip(esc(step.tip[1]),esc(step.tip[0])):''}
<details class="card compact"${innerWidth>780?' open':''}><summary>${icon('rows',25)}<span>Шаги: ${esc(stage.name)}</span>${icon('down',19)}</summary><ol class="stepList">${stage.steps.map((y,i)=>`<li class="${i<st.step?'done':i===st.step?'on':''}">${btn(`<b>${esc(y.t)}</b><span>${esc(shorten(y.big,34))}</span>`,'mineStep('+i+')','')}</li>`).join('')}</ol></details></div></div>`
let strip=$('.stages'),chip=$('.stages .on')
if(strip&&chip)strip.scrollLeft=chip.offsetLeft-strip.clientWidth/2+chip.clientWidth/2
}
function mineSet(stage,step){let st=mineItem().st;st.stage=stage;st.step=step;st.n=0;st.tally=0;mineKeep();mineWork();window.scrollTo(0,0)}
function mineStage(i){if(i!==mineItem().st.stage)mineSet(i,0)}
function mineStep(i){let st=mineItem().st;if(i!==st.step)mineSet(st.stage,i)}
function mineTap(){
let {x,st,stage,counting,final}=mineNow()
if(!x)return
if(counting){st.n++;buzz(8);keepAwake();mineKeep();mineWork();return}
buzz([14,50,14])
if(final){st.finished=true;mineKeep();return popup('Готово!',`<p>Все шаги схемы «${esc(x.p.title)}» пройдены. Закрепите нити и спрячьте концы.</p>${next('К моим схемам','go(0)')}`)}
if(st.step<stage.steps.length-1)mineSet(st.stage,st.step+1)
else mineSet(st.stage+1,0)
}
function mineFill(){let {st,total}=mineNow();st.n=total;mineKeep();mineWork()}
function mineTally(d){let st=mineItem().st;st.tally=Math.max(0,(st.tally|0)+d);if(d>0)buzz(8);mineKeep();mineWork()}
function mineBack(){
let {x,st,stages}=mineNow()
if(!x)return
if(st.n){st.n--;mineKeep();mineWork();return}
if(st.step)return mineSet(st.stage,st.step-1)
if(st.stage)mineSet(st.stage-1,stages[st.stage-1].steps.length-1)
}
function mineResetAsk(){popup('Начать схему заново?',`<p>Счётчики обнулятся, вы вернётесь к первому шагу. Сама схема и ваши правки сохранятся.</p>${next('Начать с первого шага','mineReset()')}${btn('Отмена','dialog.close()','link')}`)}
function mineReset(){let st=mineItem().st;st.finished=false;dialog.close();mineSet(0,0)}
function mineEdit(){
let {step}=mineNow()
popup('Исправить шаг',`<p class="small">Нейросеть ошиблась или в схеме опечатка? Поправьте текст по оригиналу.</p>
<div><label for="et">Название шага</label><input id="et" maxlength="80" value="${esc(step.t)}"></div>
<div><label for="eb">Что вязать</label><textarea id="eb" rows="3" maxlength="400">${esc(step.big)}</textarea></div>
<div><label for="ed">Объяснение</label><textarea id="ed" rows="4" maxlength="1500">${esc(step.d||'')}</textarea></div>
<div class="grid"><div><label for="ec">Сколько повторов</label><input id="ec" inputmode="numeric" maxlength="4" value="${step.count?.n||''}" placeholder="без счётчика"></div><div><label for="ek">Проверка в конце</label><input id="ek" maxlength="200" value="${esc(step.check||'')}" placeholder="24 петли"></div></div>
<p id="err" class="warn"></p>${next('Сохранить','mineEdited()')}`)
}
function mineEdited(){
let {step,st}=mineNow(),big=cut($('#eb').value,400)
if(!big)return $('#err').textContent='Впишите, что вязать на этом шаге.'
step.t=cut($('#et').value,80)||step.t;step.big=big
for(const [k,id,len,long] of [['d','#ed',1500,1],['check','#ek',200,0]]){let v=(long?cutLong:cut)($(id).value,len);if(v)step[k]=v;else delete step[k]}
let n=Math.round(Number($('#ec').value))
if(n>1&&n<=2000){step.count={n,unit:step.count?.unit||'rep'};delete step.tally}else delete step.count
delete step.warn;st.n=Math.min(st.n,step.count?.n||0)
mineKeep();dialog.close();mineWork()
}
// Hooks from the shared code: a field on the «Словарь» screen changed.
function mineUpdate(k){if(['ca','cb','cn','cm','ck'].includes(k))convert()}
