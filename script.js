/* ====== CONFIGURACIÓN (editar acá) ====== */
const WA = "5491138675933";
const MODO_PRUEBA = false; // true = giros ilimitados (solo para probar)
const PESO_PREMIO = 4, PESO_SIN_PREMIO = 10; // probabilidad relativa por casillero
const src = f => (window.IMGS && IMGS[f]) || "img/" + f;
// Las promos son las fotos img/promo1.jpg y promo2.jpg (el precio ya está en la foto).
// "p" se usa solo para calcular el total del pedido.
const PROMOS = [
  {id:"p1", n:"Promo 1: 12 empanadas de carne + vino San Felipe Malbec", p:35000, img:"promo1.jpg"},
  {id:"p2", n:"Promo 2: pizza de muzzarella + 2 latas de cerveza Escalada", p:25000, img:"promo2.jpg"}
];
// pre = prefijo para el nombre en el pedido. Sin "p" = se muestra "Consultar". Categoría vacía = no se muestra.
const MENU = [
  {id:"menus", t:"Menús", items:[
    {n:"Menú infantil", d:"", p:10000},
    {n:"Menú del mediodía", d:"", p:12000}]},
  {id:"pizzas", t:"Pizzas", pre:"Pizza ", items:[
    {n:"Muzzarella", d:"Salsa, aceituna y orégano.", p:16000, img:"pizza-muzza.jpg"},
    {n:"Muzzarella y albahaca", d:"Salsa, aceituna, orégano y albahaca.", p:19000, img:"pizza-albahaca.jpg"},
    {n:"Doble muzzarella", d:"Salsa, aceituna y orégano.", p:19000, img:"pizza-muzza.jpg"},
    {n:"Muzzarella y huevo", d:"Salsa, aceituna, orégano y huevo.", p:18000, img:"pizza-muzza-huevo.jpg"},
    {n:"4 quesos", d:"Muzzarella, salsa, aceituna y orégano, con roquefort, parmesano y provolone.", p:20000, img:"pizza-4quesos.jpg"},
    {n:"Con jamón", d:"Muzzarella, salsa, aceituna, orégano y jamón.", p:18000, img:"pizza-jamon.jpg"},
    {n:"Jamón y huevo", d:"Muzzarella, salsa, aceituna, orégano, jamón y huevo.", p:20000, img:"pizza-jamon-huevo.jpg"},
    {n:"Jamón y morrón", d:"Muzzarella, salsa, aceituna, orégano, jamón y morrones.", p:21000, img:"pizza-jamon-morron.jpg"},
    {n:"Rúcula y parmesano", d:"Muzzarella, salsa, aceituna, orégano y rúcula con parmesano.", p:18000, img:"pizza-rucula.jpg"},
    {n:"Jamón crudo y rúcula", d:"Muzzarella, salsa, aceitunas, orégano, jamón crudo y rúcula.", p:25000, img:"pizza-jamon-crudo.jpg"},
    {n:"Calabresa", d:"Muzzarella, salsa, aceituna, orégano y calabresa.", p:21000, img:"pizza-calabresa.jpg"},
    {n:"Verdeo", d:"Muzzarella, salsa, aceituna, orégano y verdeo.", p:18000, img:"pizza-verdeo.jpg"},
    {n:"Choclo", d:"Pizza con choclo.", p:18000, img:"pizza-choclo.jpg"},
    {n:"Fugazzeta", d:"Muzzarella, cebolla, orégano y aceite de oliva.", p:18000, img:"pizza-fugazzeta.jpg"},
    {n:"Doble fugazzeta", d:"Doble muzzarella, cebolla, orégano y aceite de oliva.", p:20000, img:"pizza-fugazzeta.jpg"},
    {n:"Pioneros", d:"2 porciones de cada gusto.", p:28000, img:"pizza-pioneros.jpg"},
    {n:"Napolitana", d:"Salsa, aceituna, orégano, tomate y provenzal.", p:18000, img:"pizza-napo.jpg"},
    {n:"Napolitana y jamón", d:"Salsa, aceituna, orégano, tomate, provenzal y jamón.", p:20000, img:"pizza-nap-jamon.jpg"},
    {n:"Napolitana y huevo", d:"Salsa, aceituna, orégano, tomate, provenzal y huevo.", p:20000, img:"pizza-nap-huevo.jpg"}]},
  {id:"empanadas", t:"Empanadas", items:[
    {n:"Docena a elección", d:"12 empanadas a elección.", p:29000, img:"empanadas.jpg"},
    {n:"Media docena a elección", d:"6 empanadas a elección.", p:17000, img:"empanadas.jpg"},
    {n:"Empanada de pollo", d:"Unidad.", p:3000, img:"empanadas.jpg"},
    {n:"Empanada salteña", d:"Unidad.", p:3000, img:"empanadas.jpg"},
    {n:"Empanada de carne picante", d:"Unidad.", p:3000, img:"empanadas.jpg"}]},
  {id:"canastitas", t:"Canastitas", pre:"Canasta ", items:[
    {n:"Muzzarella", d:"Masa artesanal y muzzarella gratinada.", p:3500, img:"canasta-muzza.jpg"},
    {n:"De verdura", d:"Masa artesanal, queso y verduras.", p:3500, img:"canasta-verdura.jpg"},
    {n:"Calabaza y parmesano", d:"Masa artesanal, queso fundido, calabaza y parmesano.", img:"canasta-calabaza.jpg"}]},
  {id:"albondigas", t:"Albóndigas", items:[]},
  {id:"milanesas", t:"Milanesas de nalga", pre:"Milanesa ", items:[
    {n:"Fugazzeta", d:"Carne de nalga o pollo crispy, muzzarella, cebolla y orégano, con guarnición.", p:15000, img:"mila-fugazzeta.jpg"},
    {n:"Cheddar y verdeo", d:"Carne de nalga o pollo crispy, cheddar y verdeo, con papas fritas.", p:15000, img:"mila-cheddar.jpg"},
    {n:"Con roquefort", d:"Carne de nalga o pollo crispy, salsa, muzzarella y roquefort, con papas fritas.", p:16000, img:"mila-roquefort.jpg"}]},
  {id:"hamburguesas", t:"Hamburguesas", pre:"Hamburguesa ", items:[
    {n:"Clásica simple", d:"Carne, queso tybo, lechuga, tomate y mayonesa, con papas fritas.", p:10500, img:"burger-clasica.jpg"},
    {n:"Doble bacon, doble carne", d:"Pan de papa, 2 medallones de carne, 2 cheddar y 2 de bacon, con papas fritas.", p:14500, img:"burger-bacon.jpg"}]},
  {id:"patynesas", t:"Patynesas", items:[]},
  {id:"tortillas", t:"Tortillas", items:[]},
  {id:"guarniciones", t:"Guarniciones", items:[]},
  {id:"ensaladas", t:"Ensaladas", items:[]},
  {id:"postres", t:"Postres", items:[]},
  {id:"varios", t:"Varios", items:[]}
];
const RULETA = [ // sentido horario desde arriba
  {l:["1","EMPANADA"],premio:1},{l:["SIN","SUERTE"]},{l:["PAPAS","FRITAS"],premio:1},{l:["PROBÁ DE","NUEVO"],retry:1},
  {l:["CASI","CASI"]},{l:["1 PATYNESA","C/ MUZZA"],premio:1},{l:["NO ES","TU DÍA"]},{l:["2","EMPANADAS"],premio:1},
  {l:["SIGUE","PARTICIPANDO"]},{l:["1 CANASTITA","RELLENA"],premio:1},{l:["PERDISTE"]},{l:["NO TE","ALCANZÓ"]}
];
/* ====== UTILIDADES ====== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => "$" + n.toLocaleString("es-AR");
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const hoy = () => new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires"}).format(new Date());
const store = {
  get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
$("#waTop").href = $("#waLink").href = wa("Hola Pioneros! Quiero hacer un pedido.");

/* ====== CARTA ====== */
const catalogo = {};
$("#promoGrid").innerHTML = PROMOS.map(p=>{catalogo[p.id]={n:p.n,p:p.p};
  return `<div class="promo"><img src="${src(p.img)}" alt="${p.n}"><button class="add" data-id="${p.id}">Pedir esta promo</button></div>`}).join("");
function card(c,it,id){
  const lab = c.pre ? c.pre+it.n.charAt(0).toLowerCase()+it.n.slice(1) : it.n;
  catalogo[id]={n:lab,p:it.p};
  const ph = it.img ? `<div class="ph"><img src="${src(it.img)}" alt="${lab}" loading="lazy"></div>` : `<div class="ph no"></div>`;
  const act = it.p ? `<button class="add" data-id="${id}" aria-label="Agregar ${lab}">+</button>`
    : `<a class="ask" target="_blank" rel="noopener" href="${wa("Hola Pioneros! Quiero consultar el precio de: "+lab)}">Consultar</a>`;
  return `<article class="card">${ph}<div class="cb"><h3>${it.n}</h3>${it.d?`<p>${it.d}</p>`:""}<div class="row"><span class="price">${it.p?money(it.p):""}</span>${act}</div></div></article>`;
}
const visibles = MENU.filter(c=>c.items.length);
$("#menu").innerHTML = visibles.map(c=>`<section id="${c.id}" class="cat"><h2 class="band">${c.t}</h2><div class="grid">${c.items.map((it,i)=>card(c,it,c.id+i)).join("")}</div></section>`).join("");
$("#cats").innerHTML = [["promos","Promos"],...visibles.map(c=>[c.id,c.t]),["puntos","Puntos"],["ruleta","Rueda"]].map(([i,t])=>`<a href="#${i}">${t}</a>`).join("");
const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
  $$("#cats a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id));
  const on=$("#cats a.on"),nv=$("#cats");if(on)nv.scrollTo({left:on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2});}}),{rootMargin:"-30% 0px -65% 0px"});
$$("#promos,.cat,#puntos,#ruleta").forEach(s=>io.observe(s));

/* ====== PEDIDO ====== */
let cart = store.get("pio_cart") || {};
function renderCart(){
  const ids=Object.keys(cart).filter(k=>catalogo[k]); let tot=0,cnt=0;
  $("#cartList").innerHTML = ids.length ? ids.map(k=>{const it=catalogo[k],q=cart[k];tot+=it.p*q;cnt+=q;
    return `<li><div><b>${it.n}</b><br><small>${money(it.p)}</small></div><div class="qty"><button data-d="-1" data-k="${k}">−</button>${q}<button data-d="1" data-k="${k}">+</button></div></li>`}).join("") : "<li>Todavía no agregaste nada.</li>";
  $("#cartTotal").textContent=money(tot);
  $("#bar").hidden=!cnt; $("#barTxt").textContent=`Ver mi pedido (${cnt})`; $("#barTot").textContent=money(tot);
  store.set("pio_cart",cart);
}
document.addEventListener("click",e=>{
  const a=e.target.closest(".add"); if(a){cart[a.dataset.id]=(cart[a.dataset.id]||0)+1;renderCart();
    const t=a.textContent;a.textContent=a.closest(".promo")?"✓ Agregada":"✓";setTimeout(()=>a.textContent=t,800)}
  const q=e.target.closest("[data-k]"); if(q){cart[q.dataset.k]+=+q.dataset.d;if(cart[q.dataset.k]<=0)delete cart[q.dataset.k];renderCart()}
});
const drawer=$("#drawer");
$("#bar").onclick=()=>drawer.classList.add("open");
$("#closeCart").onclick=()=>drawer.classList.remove("open");
drawer.onclick=e=>{if(e.target===drawer)drawer.classList.remove("open")};
$("#send").onclick=()=>{
  const ids=Object.keys(cart).filter(k=>catalogo[k]); if(!ids.length)return alert("Agregá al menos un producto.");
  let tot=0,t="Hola Pioneros! Quiero hacer este pedido:\n\n";
  ids.forEach(k=>{tot+=catalogo[k].p*cart[k];t+=`• ${cart[k]} x ${catalogo[k].n} (${money(catalogo[k].p*cart[k])})\n`});
  t+=`\nTotal: ${money(tot)}\nNombre: ${$("#cname").value||"-"}\nEntrega: ${$("#caddr").value||"-"}`;
  window.open(wa(t),"_blank");
};
renderCart();

/* ====== ENCUESTA ====== */
const notas={};
$$(".rate").forEach(r=>{
  r.lastElementChild.innerHTML=[1,2,3,4,5].map(n=>`<button type="button" data-n="${n}" aria-label="${n} estrellas">★</button>`).join("");
  r.lastElementChild.onclick=e=>{const b=e.target.closest("button");if(!b)return;notas[r.dataset.k]=+b.dataset.n;
    [...r.lastElementChild.children].forEach((x,i)=>x.classList.toggle("on",i<+b.dataset.n))};
});
$("#survey").onsubmit=e=>{e.preventDefault();
  if(Object.keys(notas).length<3)return alert("Puntuá los tres ítems con estrellas.");
  window.open(wa("Mi opinión sobre Pioneros:\n"+Object.entries(notas).map(([k,v])=>`${k}: ${v}/5`).join("\n")+"\nComentario: "+($("#sc").value||"-")),"_blank");
};

/* ====== LA RUEDA DEL SABOR Y TUS PREMIOS ====== */
const cv=$("#wheel"),ctx=cv.getContext("2d"),N=RULETA.length,S=cv.width,C=S/2,R=C-6,A=2*Math.PI/N;
function drawWheel(){
  ctx.clearRect(0,0,S,S);
  RULETA.forEach((w,i)=>{
    const a0=-Math.PI/2+i*A;
    ctx.beginPath();ctx.moveTo(C,C);ctx.arc(C,C,R,a0,a0+A);ctx.closePath();
    ctx.fillStyle=w.premio?"#cc0001":"#16120f";ctx.fill();ctx.strokeStyle="#d4a017";ctx.lineWidth=3;ctx.stroke();
    ctx.save();ctx.translate(C,C);ctx.rotate(a0+A/2);ctx.textAlign="right";ctx.textBaseline="middle";
    ctx.fillStyle="#fff";ctx.font="700 30px Oswald, Arial Narrow, sans-serif";
    w.l.forEach((ln,j)=>ctx.fillText(ln,R-26,(j-(w.l.length-1)/2)*34));ctx.restore();
  });
}
drawWheel(); if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawWheel);
let rot=0,girando=false;
const estado=()=>{if(MODO_PRUEBA)return null;const g=store.get("pio_ruleta");return g&&g.fecha===hoy()?g:null};
function mensajeYBloqueo(){
  const g=estado();
  $("#spin").disabled=!!g&&!g.retry;
  $("#spinMsg").textContent=g&&!g.retry?(g.premio?`Hoy ganaste: ${g.nombre}. Volvé mañana para otro giro.`:"Ya giraste hoy. ¡Volvé mañana!"):"";
}
function sorteo(){
  const pesos=RULETA.map(w=>w.premio?PESO_PREMIO:PESO_SIN_PREMIO);let r=Math.random()*pesos.reduce((a,b)=>a+b);
  return pesos.findIndex(p=>(r-=p)<0);
}
function modal(html){$("#modalIn").innerHTML=html+`<br><button class="btn ghost" style="color:#1a1210;border-color:#1a1210" onclick="document.getElementById('modal').hidden=true">Cerrar</button>`;$("#modal").hidden=false}
$("#spin").onclick=()=>{
  if(girando||$("#spin").disabled)return;
  const g0=estado(); if(g0&&!g0.retry)return;
  girando=true;$("#spin").disabled=true;
  const i=sorteo(),centro=i*30+15,jit=(Math.random()-.5)*16;
  rot+=360*6+((360-centro-(rot%360)+jit)%360+360)%360;
  void cv.offsetWidth;cv.style.transform=`rotate(${rot}deg)`;
  setTimeout(()=>{
    const w=RULETA[i],nombre=w.l.join(" ");
    store.set("pio_ruleta",{fecha:hoy(),premio:!!w.premio,retry:!!w.retry,nombre});
    girando=false;mensajeYBloqueo();
    if(w.premio) modal(`<h3>¡Ganaste!</h3><p class="prize">${nombre}</p><p style="font-size:.85rem;color:#6b5a52">Mostrá esta pantalla al hacer tu pedido. Válido solo hoy.</p>`);
    else modal(`<h3>${w.retry?"Probá de nuevo":nombre}</h3><p>${w.retry?"Tenés otro giro. ¡Dale!":"Esta vez no hubo premio. ¡Mañana hay otra chance!"}</p>`);
  },5700);
};
mensajeYBloqueo();
