function updateClock(){

const now=new Date();

const hari=[
"Minggu",
"Senin",
"Selasa",
"Rabu",
"Kamis",
"Jumat",
"Sabtu"
];

const bulan=[
"Januari",
"Februari",
"Maret",
"April",
"Mei",
"Juni",
"Juli",
"Agustus",
"September",
"Oktober",
"November",
"Desember"
];

let jam=String(now.getHours()).padStart(2,"0");
let menit=String(now.getMinutes()).padStart(2,"0");
let detik=String(now.getSeconds()).padStart(2,"0");

document.getElementById("clock").innerHTML=
`${jam}:${menit}:${detik}`;

document.getElementById("date").innerHTML=
`${hari[now.getDay()]},
${now.getDate()}
${bulan[now.getMonth()]}
${now.getFullYear()}`;

}

setInterval(updateClock,1000);

updateClock();