const tg = window.Telegram.WebApp;
tg.expand();

const userId = tg.initDataUnsafe.user.id;
const API = "https://ekox-backend-fst1.onrender.com";

let clicks = 0;

coin.onclick = ()=>{
  clicks++;
  coin.style.transform="scale(1.1)";
  setTimeout(()=>coin.style.transform="scale(1)",80);
};

setInterval(()=>{
  if(clicks===0) return;
  fetch(API+"/sync",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({ userId, clicks })
  })
  .then(r=>r.json())
  .then(d=>{
    balance.textContent=d.balance;
    weekly.textContent=d.weekly;
    level.textContent=d.level;
  });
  clicks=0;
},1000);

fetch(API+"/me/"+userId)
.then(r=>r.json())
.then(d=>{
  balance.textContent=d.balance;
  weekly.textContent=d.weekly;
  level.textContent=d.level;
});

function showTop(){
  fetch(API+"/top")
  .then(r=>r.json())
  .then(d=>{
    list.innerHTML="<h3>🏆 TOP 10</h3>"+
      d.slice(0,10).map(u=>
        `${u.rank}. ${u.balance} 🪙`
      ).join("<br>");
  });
}

function showWeekly(){
  fetch(API+"/weekly-top")
  .then(r=>r.json())
  .then(d=>{
    list.innerHTML="<h3>🗓 WEEKLY TOP 10</h3>"+
      d.slice(0,10).map(u=>
        `${u.rank}. ${u.weekly} 🪙`
      ).join("<br>");
  });
}
