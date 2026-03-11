let quotes=[]
let fuse

async function loadQuotes(){

const res=await fetch("data/quotes.json")
quotes=await res.json()

quotes.sort((a,b)=>new Date(b.time)-new Date(a.time))

initSearch()

renderQuotes(quotes)

}

function initSearch(){

fuse=new Fuse(quotes,{
keys:["text","tags"],
threshold:0.35
})

}

function renderQuotes(list){

const container=document.getElementById("quotes-list")
container.innerHTML=""

list.forEach(q=>{

const div=document.createElement("div")
div.className="quote"
div.id="quote-"+q.id

div.innerHTML=`

<div class="text">
${q.text}
</div>

<div class="meta">

<span>${q.time}</span>

<div class="tags">
${q.tags.map(t=>`<span>#${t}</span>`).join("")}
</div>

</div>

`

container.appendChild(div)

})

bindTagClick()

}

function bindTagClick(){

document.querySelectorAll(".tags span").forEach(tag=>{

tag.onclick=()=>{

const text=tag.innerText.replace("#","")

document.getElementById("search").value=text

searchQuotes()

}

})

}

function searchQuotes(){

const keyword = document.getElementById("search").value.trim()

let list = quotes

if(currentCategory !== "all"){
list = list.filter(q=>q.category===currentCategory)
}

if(!keyword){
renderQuotes(list)
return
}

const result = fuse.search(keyword)

renderQuotes(result.map(r=>r.item))

}

document.getElementById("search").addEventListener("input",searchQuotes)

function randomQuote(){

const index=Math.floor(Math.random()*quotes.length)

const q=quotes[index]

const el=document.getElementById("quote-"+q.id)

document.querySelectorAll(".quote").forEach(x=>x.classList.remove("highlight"))

el.classList.add("highlight")

el.scrollIntoView({
behavior:"smooth",
block:"center"
})

}

document.getElementById("randomBtn").onclick=randomQuote

function toggleTheme(){

document.body.classList.toggle("dark")

localStorage.setItem(
"theme",
document.body.classList.contains("dark")?"dark":"light"
)

}

document.getElementById("themeBtn").onclick=toggleTheme

function initTheme(){

const saved=localStorage.getItem("theme")

if(saved==="dark"){
document.body.classList.add("dark")
}

}
function getTodayIndex(){

const today = new Date()

const seed =
today.getFullYear()*10000 +
(today.getMonth()+1)*100 +
today.getDate()

return seed % quotes.length

}

initTheme()
loadQuotes()

function renderTodayQuote(){

const index = getTodayIndex()

const q = quotes[index]

const box = document.getElementById("today-quote")

box.innerHTML = `
<div class="today-text">
${q.text}
</div>
<div class="today-meta">
${q.time}
</div>
`

}

let currentCategory = "all"

document.querySelectorAll(".categories button")
.forEach(btn=>{

btn.onclick = ()=>{

currentCategory = btn.dataset.cat

filterQuotes()

}

})

function filterQuotes(){

let list = quotes

if(currentCategory !== "all"){

list = list.filter(q=>q.category===currentCategory)

}

renderQuotes(list)

}