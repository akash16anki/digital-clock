const h3 = document.getElementById("h3");

setInterval(()=> { 
let now = new Date();
let time = now.toLocaleTimeString();
h3.textContent=time;
},1000);

