const scene=document.querySelector('.scene'),now=new Date(),hour=now.getHours()
const season=Math.floor(((now.getMonth()+1)%12)/3)
const light=hour>=6&&hour<18
scene.querySelector('stop:last-child').setAttribute('stop-color',light?['#b4cedf','#94cba1','#7ac6cb','#ed995b'][season]:['#537597','#487976','#396875','#895867'][season])
if(light)scene.querySelectorAll('circle:not([r="81"])').forEach(c=>c.remove())
const deer=document.querySelector('#deer')
if(matchMedia('(prefers-reduced-motion:reduce)').matches)deer.classList.add('show')
else{
 setTimeout(()=>deer.classList.add('show'),3500)
 setInterval(()=>deer.classList.toggle('show'),18000)
 document.querySelector('header').onpointermove=e=>{
 const x=e.clientX/innerWidth-.5
 scene.style.setProperty('--x',2*x+'px')
 scene.style.setProperty('--y',6*x+'px')
 }
 function particle(name,attrs,frames,ms){
 const el=document.createElementNS(scene.namespaceURI,name)
 for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value)
 scene.append(el)
 el.animate(frames,ms).onfinish=()=>el.remove()
 }
 setInterval(()=>{
 if(document.hidden)return
 const x=Math.random()*1000
 if(season===2)particle('circle',{cx:x,cy:360,r:2,fill:'#fff38e'},[{opacity:0},{opacity:1},{opacity:0,transform:'translate(28px,-97px)'}],4600)
 else particle('ellipse',{cx:x,cy:-5,rx:season===0?2:4,ry:2,fill:['white','#ffd5df','','#f4a35d'][season]},[{opacity:.75},{transform:'translate(66px,445px)',opacity:.2}],9000)
 },season===0?220:650)
 if(!light)setInterval(()=>particle('path',{d:'M865 26l-80 47',stroke:'#fff'},[{opacity:0},{opacity:.7},{transform:'translate(-230px,134px)',opacity:0}],920),14500)
}
