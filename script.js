let cart=JSON.parse(localStorage.getItem("cart"))||[],current;

const data=[
{
n:"Blazer Estructurado Negro",
p:120,
c:"chaqueta",
i:"https://images.unsplash.com/photo-1593032465171-8c3b9d0a4c9e"
},
{
n:"Vestido Satinado Negro",
p:95,
c:"vestido",
i:"https://images.unsplash.com/photo-1520974735194-8d8b0b3c4b8c"
},
{
n:"Chaqueta Oversize Urbana",
p:150,
c:"chaqueta",
i:"https://images.unsplash.com/photo-1544441893-675973e31985"
},
{
n:"Vestido Minimalista Negro",
p:110,
c:"vestido",
i:"https://images.unsplash.com/photo-1519741497674-611481863552"
},
{
n:"Top Elegante de Tirantes",
p:60,
c:"vestido",
i:"https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
},
{
n:"Blazer Gris Entallado",
p:130,
c:"chaqueta",
i:"https://images.unsplash.com/photo-1593030761757-71fae45fa0e7"
}
];

const $=id=>document.getElementById(id);

function show(arr){
$("products").innerHTML=arr.map(p=>
`<div class="card reveal" onclick="openModal('${p.n}')">
<img src="${p.i}">
<h4>${p.n}</h4>
<p>$${p.p}</p>
</div>`).join("");
observeReveal();
}

function filter(c){show(c=="all"?data:data.filter(x=>x.c==c))}

function openModal(n){
current=data.find(x=>x.n==n);
$("modal").style.display="block";
$("mImg").src=current.i;
$("mTitle").innerText=current.n;
$("mPrice").innerText="$"+current.p;
}

function closeModal(){$("modal").style.display="none"}

function addCart(){
cart.push(current);
localStorage.setItem("cart",JSON.stringify(cart));
updateCart();
}

function updateCart(){
$("list").innerHTML=cart.map(x=>`<li>${x.n} - $${x.p}</li>`).join("");
$("count").innerText=cart.length;
$("total").innerText=cart.reduce((a,b)=>a+b.p,0);
}

function toggleCart(){$("cart").classList.toggle("show")}
function scrollToProducts(){$("products").scrollIntoView({behavior:"smooth"})}

/* ANIMACIÓN */
function observeReveal(){
const obs=new IntersectionObserver(entries=>{
entries.forEach(e=>{
if(e.isIntersecting) e.target.classList.add("active");
});
});
document.querySelectorAll(".reveal").forEach(el=>obs.observe(el));
}

updateCart();
show(data);