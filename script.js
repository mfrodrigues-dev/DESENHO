const works = [
["Personagem em movimento","Personagem","Estudo de personagem com linhas angulares, hachuras e sensação de ação."],
["Retrato de horror","Horror","Criatura de expressão intensa e anatomia estilizada, explorando contraste e atmosfera."],
["Guardião das chamas","Fantasia","Raposa fantástica em composição ornamental, com acentos de cor e traço expressivo."],
["Dualidade","Retrato","Retrato expressivo que explora contraste, identidade e transformação por meio das cores."],
["Silêncio","Personagem","Personagem em pose contemplativa, envolvido por formas circulares e contrastes cromáticos."],
["Personagem em verde","Fantasia","Figura fantástica com cabelo verde, vestimenta escura e detalhes de forte contraste."],
["Encontro com o desconhecido","Fantasia sombria","Cena construída com textura, movimento e escala dramática."],
["Monkey D. Dragon — versão revisitada","Anime","Nova versão da ilustração de Dragon, com textura de lápis de cor, chuva e atmosfera de tempestade."],
["Olhar marcado","Estudo","Estudo gráfico de um olhar emoldurado por geometria e símbolos visuais."],
["Retrato em grafite","Retrato","Estudo de rosto com linhas suaves, expressão serena e sombreamento leve."],
["Figura em universo fantástico","Fantasia","Ilustração colorida que combina personagem, cenário imaginativo e elementos fantásticos."],
["Criatura texturizada","Horror","Estudo de criatura com superfície orgânica e textura densa."],
["Um gesto de liberdade","Anime","Personagem em composição monocromática, com perspectiva expressiva."],
["Figura ritualística","Simbólico","Composição de figura humana e elementos gráficos em atmosfera mística."],
["Caderno de símbolos","Sketchbook","Página de sketchbook com olhos, formas, signos e pequenos personagens."],
["Estudo de figura","Figura humana","Desenho de corpo inteiro com foco em postura, proporção e gesto."],
["Estudo de movimento","Figura humana","Estudo gestual com sobreposição de poses e linhas fluidas."],
["Estudos de anatomia e narrativa","Sketchbook","Página de sketchbook que combina observação, figura humana e experimentação."]
];
const gallery=document.getElementById("gallery");
let visible=works.map((w,i)=>i), current=0;
function render(){
 gallery.innerHTML="";
 visible.forEach(i=>{
  const [title,cat,desc]=works[i], card=document.createElement("article");
  card.className="work-card";
  card.innerHTML=`<div class="work-image"><img loading="lazy" src="assets/obra-${String(i+1).padStart(2,"0")}.jpg" alt="${title}"></div><div class="work-info"><h3>${title}</h3><span>${cat}</span></div><p class="work-desc">${desc}</p>`;
  card.addEventListener("click",()=>openLightbox(i)); gallery.appendChild(card);
 });
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
 visible=btn.dataset.filter==="Todos"?works.map((w,i)=>i):works.map((w,i)=>w[1]===btn.dataset.filter?i:-1).filter(i=>i>=0);render();
}));
const lb=document.getElementById("lightbox"), lbImg=lb.querySelector("img"), cap=lb.querySelector("figcaption");
function openLightbox(i){current=i;updateLightbox();lb.classList.add("open");lb.setAttribute("aria-hidden","false");}
function updateLightbox(){lbImg.src=`assets/obra-${String(current+1).padStart(2,"0")}.jpg`;lbImg.alt=works[current][0];cap.textContent=works[current][0];}
function close(){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");}
lb.querySelector(".close").onclick=close;
lb.querySelector(".prev").onclick=()=>{current=(current+works.length-1)%works.length;updateLightbox();};
lb.querySelector(".next").onclick=()=>{current=(current+1)%works.length;updateLightbox();};
lb.addEventListener("click",e=>{if(e.target===lb)close();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();if(e.key==="ArrowLeft"&&lb.classList.contains("open")){current=(current+works.length-1)%works.length;updateLightbox();}if(e.key==="ArrowRight"&&lb.classList.contains("open")){current=(current+1)%works.length;updateLightbox();}});
render();