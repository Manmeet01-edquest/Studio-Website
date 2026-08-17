const props = [
  {id:"FP-001",name:"Ribbed Stone Bowl",cat:"Tableware",price:"₹350/day",desc:"A tactile stone-toned bowl for food, beauty and still-life compositions.",c1:"#d7c7a8",c2:"#6f6655",shape:"round"},
  {id:"FP-014",name:"Amber Tumbler",cat:"Glassware",price:"₹250/day",desc:"Warm translucent glass that catches hard light beautifully.",c1:"#e3a75f",c2:"#795a35",shape:"glass"},
  {id:"FP-022",name:"Vintage Brass Frame",cat:"Metal Objects",price:"₹450/day",desc:"A characterful brass frame for layered product stories and editorial sets.",c1:"#d6b65c",c2:"#76581f",shape:"block"},
  {id:"FP-031",name:"Travertine Plinth",cat:"Marble & Stone",price:"₹700/day",desc:"A substantial natural-stone riser designed to give products a quiet pedestal.",c1:"#ddd0b7",c2:"#9c8c73",shape:"block"},
  {id:"FP-044",name:"Sculptural Glass Vase",cat:"Decor",price:"₹500/day",desc:"A sculptural vessel with a soft silhouette for florals, cosmetics and objects.",c1:"#dce6df",c2:"#7e9d91",shape:"glass"},
  {id:"FP-058",name:"Wooden Keepsake Box",cat:"Wood & Storage",price:"₹300/day",desc:"A warm wooden object for lifestyle, jewellery and tabletop compositions.",c1:"#ad8053",c2:"#513520",shape:"block"},
  {id:"FP-066",name:"Classic Candle Stand",cat:"Lighting",price:"₹300/day",desc:"A minimal stand for candle-lit scenes and intimate campaign frames.",c1:"#e5ddce",c2:"#8d8170",shape:"arch"},
  {id:"FP-073",name:"Acrylic Shape Set",cat:"Shoot Essentials",price:"₹450/day",desc:"Clean acrylic forms for contemporary product photography and beauty shots.",c1:"#cce6df",c2:"#718e88",shape:"block"},
  {id:"FP-081",name:"Jewellery Display Box",cat:"Jewellery & Fashion",price:"₹400/day",desc:"A compact display piece for rings, chains and fashion accessories.",c1:"#e6d9c4",c2:"#9d8565",shape:"block"},
  {id:"FP-093",name:"Vintage Magazine Stack",cat:"Books & Magazines",price:"₹250/day",desc:"Layered vintage paper texture for desk, fashion and editorial scenes.",c1:"#d6bda1",c2:"#665242",shape:"block"},
  {id:"FP-107",name:"Sea Glass Bowl",cat:"Glassware",price:"₹350/day",desc:"Soft sea-glass tones that add a cool counterpoint to warm sets.",c1:"#a7d1c7",c2:"#507d77",shape:"round"},
  {id:"FP-119",name:"Wooden Serving Board",cat:"Tableware",price:"₹300/day",desc:"A natural board for food styling, hospitality and earthy product compositions.",c1:"#bd8c5e",c2:"#634329",shape:"block"}
];

let selected = [];
let activeCat = "All";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function categories(){
  const cats = ["All", ...new Set(props.map(p=>p.cat))];
  $("#filters").innerHTML = cats.map(c=>`<button class="filter ${c===activeCat?"active":""}" data-cat="${c}">${c}</button>`).join("");
  $$(".filter").forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat; categories(); renderCatalog();});
}

function renderCatalog(){
  const q = $("#searchInput").value.toLowerCase().trim();
  const data = props.filter(p => (activeCat==="All" || p.cat===activeCat) && (p.name+" "+p.cat+" "+p.desc).toLowerCase().includes(q));
  $("#catalogGrid").innerHTML = data.map(p=>`
    <article class="catalog-card" data-id="${p.id}">
      <div class="catalog-image" style="background:radial-gradient(circle at 75% 20%, ${p.c1}55, transparent 35%),linear-gradient(135deg,#ece6d9,#c9c0ae)">
        <div class="shape ${p.shape}" style="--c1:${p.c1};--c2:${p.c2}"></div>
      </div>
      <div class="catalog-info">
        <div><small>${p.cat} · ${p.id}</small><h3>${p.name}</h3></div>
        <span class="price">${p.price}</span>
      </div>
    </article>`).join("");
  $("#emptyState").hidden = data.length !== 0;
  $$(".catalog-card").forEach(c=>c.onclick=()=>openDetail(c.dataset.id));
}

function openDetail(id){
  const p = props.find(x=>x.id===id);
  $("#detailContent").innerHTML = `
    <div class="detail-visual" style="--c1:${p.c1};--c2:${p.c2}">
      <div class="shape ${p.shape}" style="--c1:${p.c1};--c2:${p.c2}"></div>
    </div>
    <div class="detail-meta">
      <div><p class="eyebrow"><span></span>${p.cat} · ${p.id}</p><h2>${p.name}</h2></div>
      <strong>${p.price}</strong>
    </div>
    <p class="detail-description">${p.desc}</p>
    <div class="modal-actions">
      <button class="btn btn-dark" onclick="addToRequest('${p.id}');closeAll();openQuote()">Add to rental <span>+</span></button>
      <button class="btn btn-ghost" data-close>Close</button>
    </div>`;
  $("#detailModal").classList.add("open");
  $("#overlay").classList.add("show");
  document.body.classList.add("locked");
  $$("#detailModal [data-close]").forEach(b=>b.onclick=closeAll);
}

function addToRequest(id){
  if(!selected.includes(id)) selected.push(id);
  else showToast("That prop is already in your request.");
  renderRequest();
}

function renderRequest(){
  $("#requestItems").innerHTML = selected.length ? selected.map(id=>{
    const p=props.find(x=>x.id===id);
    return `<div class="request-item"><span>${p.name}<small style="display:block;color:#777;margin-top:3px">${p.id} · ${p.price}</small></span><button onclick="removeFromRequest('${id}')">×</button></div>`
  }).join("") : `<p style="font-size:12px;color:#777;line-height:1.6">Your request is empty. Add props from the collection first.</p>`;
  $("#requestCount").textContent=selected.length;
}
function removeFromRequest(id){selected=selected.filter(x=>x!==id);renderRequest();}

function openQuote(){ $("#quoteDrawer").classList.add("open"); $("#overlay").classList.add("show"); document.body.classList.add("locked"); renderRequest(); }
function closeAll(){ $$(".drawer,.modal").forEach(x=>x.classList.remove("open")); $("#overlay").classList.remove("show"); document.body.classList.remove("locked"); }
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}

document.addEventListener("click", e=>{
  if(e.target.closest("[data-open-quote]")) openQuote();
  if(e.target.closest("[data-open-terms]")){ $("#termsModal").classList.add("open");$("#overlay").classList.add("show");document.body.classList.add("locked"); }
  if(e.target.closest("[data-open-special]")){openQuote();showToast("Tell us about the special prop in the notes field.");}
  if(e.target.closest("[data-close]")) closeAll();
  if(e.target===$("#overlay")) closeAll();
});
$("#searchInput").addEventListener("input",renderCatalog);
$("#menuBtn").onclick=()=>showToast("Use the section links on desktop; mobile navigation is represented by the prototype menu button.");

$("#quoteForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!selected.length){showToast("Add at least one prop to your request first.");return}
  $("#quoteSuccess").hidden=false;
  e.target.reset();
  selected=[];
  renderRequest();
});
$("#contactForm").addEventListener("submit",e=>{e.preventDefault();$("#contactSuccess").hidden=false;e.target.reset();});
const today = new Date().toISOString().slice(0,10);
$("#dateFrom").min=today;$("#dateTo").min=today;

categories();renderCatalog();renderRequest();
