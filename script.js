const monthE1=document.getElementById("month");
const dayE1=document.getElementById("day");
const dateE1=document.getElementById("date");
const yearE1=document.getElementById("year");
const current=new Date();
console.log(current.getFullYear());
const mon=current.getMonth();
monthE1.innerText=current.toLocaleString("en",{month:"long"});
dayE1.innerText=current.toLocaleString("en",{weekday:"long"})
dateE1.innerText=current.getDate()
yearE1.innerText=current.getFullYear()