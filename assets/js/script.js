/*=========================================
  SIAK TEGAL
  SCRIPT.JS
=========================================*/

const menus = [

{
    title:"Perencanaan",
    icon:"bi-cash-stack",
    desc:"Perencanaan anggaran pemerintah daerah.",
    url:"#"
},

{
    title:"Pendapatan",
    icon:"bi-graph-up-arrow",
    desc:"Data pendapatan daerah.",
    url:"#"
},

{
    title:"Belanja",
    icon:"bi-wallet2",
    desc:"Informasi belanja daerah.",
    url:"#"
},

{
    title:"Realisasi",
    icon:"bi-bar-chart-line",
    desc:"Realisasi APBD.",
    url:"#"
},

{
    title:"OPD",
    icon:"bi-bank",
    desc:"Organisasi Perangkat Daerah.",
    url:"#"
},

{
    title:"Dokumen",
    icon:"bi-file-earmark-text",
    desc:"Dokumen Anggaran.",
    url:"#"
},

{
    title:"Monitoring",
    icon:"bi-clipboard-data",
    desc:"Monitoring seluruh kegiatan.",
    url:"#"
},

{
    title:"Statistik",
    icon:"bi-pie-chart",
    desc:"Grafik dan statistik anggaran.",
    url:"#"
}

];

const menuContainer = document.getElementById("menu-container");

menus.forEach(menu=>{

menuContainer.innerHTML += `

<div class="menu-card">

<div class="menu-icon">

<i class="bi ${menu.icon}"></i>

</div>

<h3>${menu.title}</h3>

<p>${menu.desc}</p>

</div>

`;

});


/*=========================================
NAVBAR EFFECT
=========================================*/

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>30){

header.style.background="rgba(8,28,53,.85)";

header.style.backdropFilter="blur(25px)";

}

else{

header.style.background="rgba(0,0,0,.15)";

}

});


/*=========================================
CARD EFFECT
=========================================*/

document.addEventListener("mouseover",(e)=>{

if(e.target.closest(".menu-card")){

e.target.closest(".menu-card").style.transform="translateY(-10px) scale(1.03)";

}

});

document.addEventListener("mouseout",(e)=>{

if(e.target.closest(".menu-card")){

e.target.closest(".menu-card").style.transform="translateY(0px) scale(1)";

}

});