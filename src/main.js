import "./style.css";

const pairs = [
  ["EUR/USD","OANDA:EURUSD"],["GBP/USD","OANDA:GBPUSD"],["USD/JPY","OANDA:USDJPY"],
  ["USD/CHF","OANDA:USDCHF"],["USD/CAD","OANDA:USDCAD"],["AUD/USD","OANDA:AUDUSD"],
  ["NZD/USD","OANDA:NZDUSD"],["EUR/JPY","OANDA:EURJPY"],["GBP/JPY","OANDA:GBPJPY"],
  ["EUR/GBP","OANDA:EURGBP"],["AUD/JPY","OANDA:AUDJPY"],["EUR/AUD","OANDA:EURAUD"]
];
let selected = pairs[0];
let selectedInterval = "1";

function chartMarkup(symbol){
  const config = {
    autosize: true, symbol, interval: selectedInterval, timezone: "Etc/UTC",
    theme: "dark", style: "1", locale: "en", enable_publishing: false,
    hide_top_toolbar: false, hide_legend: false, save_image: false,
    allow_symbol_change: true, calendar: false, support_host: "https://www.tradingview.com"
  };
  return `<div class="tradingview-widget-container" style="height:100%;width:100%"><div class="tradingview-widget-container__widget" style="height:calc(100% - 32px);width:100%"></div><div style="height:32px;line-height:32px;text-align:center"><a href="https://www.tradingview.com/" target="_blank" rel="noopener" style="color:#7187a3;font-size:10px;text-decoration:none">Charts by TradingView</a></div><script type="application/json" id="tv-config">${JSON.stringify(config)}</script></div>`;
}
function renderChart(){
  const host = document.getElementById("tradingview_chart");
  host.innerHTML = chartMarkup(selected[1]);
  const cfg = JSON.parse(host.querySelector("#tv-config").textContent);
  const script = document.createElement("script");
  script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
  script.async = true;
  script.text = JSON.stringify(cfg);
  host.querySelector(".tradingview-widget-container").appendChild(script);
}
function bindTimeframes(){
  const controls=document.getElementById("timeframe-buttons");
  controls.querySelectorAll("[data-interval]").forEach(button=>button.addEventListener("click",()=>{
    selectedInterval=button.dataset.interval;
    controls.querySelectorAll("[data-interval]").forEach(item=>item.classList.toggle("active",item===button));
    renderChart();
  }));
}
function renderPairs(){
  const buttons = document.getElementById("pair-buttons");
  buttons.innerHTML = pairs.map(p=>`<button class="pair-btn ${p===selected?"active":""}" data-symbol="${p[1]}">${p[0]}</button>`).join("");
  buttons.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{
    selected = pairs.find(p=>p[1]===btn.dataset.symbol);
    renderPairs(); renderChart();
  }));
  document.getElementById("watchlist").innerHTML = pairs.map(p=>`<tr><td>${p[0]}</td><td><a class="table-link" href="#" data-chart="${p[1]}">Open chart ↗</a></td><td>1m / 5m</td><td><span class="status-pill">Not connected</span></td><td><span class="status-pill">Monitor</span></td></tr>`).join("");
  document.querySelectorAll("[data-chart]").forEach(a=>a.addEventListener("click",e=>{
    e.preventDefault(); selected=pairs.find(p=>p[1]===a.dataset.chart); renderPairs();renderChart();window.scrollTo({top:document.querySelector(".panel").offsetTop-70,behavior:"smooth"});
  }));
  document.getElementById("alert-pair").innerHTML = pairs.map(p=>`<option value="${p[0]}">${p[0]}</option>`).join("");
}
function tick(){
  document.getElementById("clock").textContent = new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Lagos",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(new Date())+" WAT";
}
async function checkBackend(){
  try{
    const r=await fetch("/api/status");
    if(!r.ok) throw new Error("API unavailable");
    const d=await r.json();
    document.getElementById("data-status").textContent="ONLINE";
    document.getElementById("data-time").textContent=`Backend reachable · ${new Date(d.time).toLocaleTimeString()}`;
  }catch{
    document.getElementById("data-status").textContent="PARTIAL";
    document.getElementById("data-time").textContent="Charts use TradingView embed; sentiment needs provider verification.";
  }
}
const storageKey="titan-forex-alert-notes-v1";
function loadAlerts(){try{return JSON.parse(localStorage.getItem(storageKey)||"[]")}catch{return []}}
function saveAlerts(items){localStorage.setItem(storageKey,JSON.stringify(items));drawAlerts()}
function drawAlerts(){
  const items=loadAlerts(), host=document.getElementById("alerts-list");
  if(!items.length){host.innerHTML='<div class="empty-line">No reminders saved yet.</div>';return}
  host.innerHTML=items.map((x,i)=>`<div class="alert-item"><span><b>${x.pair}</b> · Watch when price moves ${x.condition} ${x.price}</span><button data-remove="${i}">REMOVE</button></div>`).join("");
  host.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{const a=loadAlerts();a.splice(Number(b.dataset.remove),1);saveAlerts(a)}));
}
document.getElementById("alert-form").addEventListener("submit",e=>{
  e.preventDefault();
  const price=Number(document.getElementById("alert-price").value);
  if(!Number.isFinite(price)||price<=0)return;
  const items=loadAlerts();
  items.push({pair:document.getElementById("alert-pair").value,price,condition:document.getElementById("alert-condition").value,created:new Date().toISOString()});
  saveAlerts(items);document.getElementById("alert-price").value="";
});
document.getElementById("year").textContent=new Date().getFullYear();
renderPairs();bindTimeframes();renderChart();tick();setInterval(tick,1000);checkBackend();drawAlerts();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("/sw.js").catch(()=>{});
