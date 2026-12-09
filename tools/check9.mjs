import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
const base = process.argv[2] || "http://localhost:8899";
const PORT = 9344;
const chrome = spawn("google-chrome", ["--headless=new","--disable-gpu","--force-prefers-reduced-motion","--window-size=1280,900",`--remote-debugging-port=${PORT}`,"--user-data-dir=/tmp/cdp9-"+Date.now(),"about:blank"],{stdio:"ignore"});
async function wsUrl(){for(let i=0;i<60;i++){try{const r=await fetch(`http://127.0.0.1:${PORT}/json/list`);const l=await r.json();const p=l.find(t=>t.type==="page");if(p)return p.webSocketDebuggerUrl;}catch(e){}await sleep(250);}throw new Error("no target");}
const ws=new WebSocket(await wsUrl()); await new Promise(r=>ws.onopen=r);
let id=0; const pend=new Map(); const ev=[];
ws.onmessage=m=>{const x=JSON.parse(m.data); if(x.id&&pend.has(x.id)){pend.get(x.id)(x);pend.delete(x.id);} else if(x.method) ev.push(x);};
const send=(method,params={})=>new Promise(res=>{const n=++id;pend.set(n,res);ws.send(JSON.stringify({id:n,method,params}));});
await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
const waitEv=async(m,t=15000)=>{const t0=Date.now();while(Date.now()-t0<t){const i=ev.findIndex(e=>e.method===m);if(i>=0)return ev.splice(i,1)[0];await sleep(60);}return null;};
const evl=async e=>{const r=await send("Runtime.evaluate",{expression:e,returnByValue:true,awaitPromise:true});return r.result?.result?.value;};
const go=async u=>{await send("Page.navigate",{url:u});await waitEv("Page.loadEventFired");await sleep(1200);};

await go(`${base}/index.html`);
console.log("logo:", await evl(`(()=>{const i=document.querySelector('.brand__mark img');return i? i.getAttribute('src')+' loaded='+(i.naturalWidth>0) : 'no img (initial fallback)';})()`));

await go(`${base}/checkout.html`);
await evl(`localStorage.setItem('dukkan:cart', JSON.stringify([{id:'iphone-13-pro', qty:1}]))`);
await go(`${base}/checkout.html`);
console.log("payments:", await evl(`(()=>{const rs=[...document.querySelectorAll('#co-payments input[name=payment]')];return rs.map(r=>r.value+(r.disabled?'(off)':'')+(r.checked?'*':'')).join(', ')+' | labels: '+document.querySelectorAll('#co-payments .pay-option').length;})()`));
const ship=async g=>{await evl(`(()=>{const s=document.getElementById('co-gov'); s.value=${JSON.stringify(g)}; s.dispatchEvent(new Event('change',{bubbles:true})); return 1;})()`); await sleep(250); return evl(`(document.querySelector('[data-sum-shipping]')?.textContent||'')+' / total '+(document.querySelector('[data-sum-total]')?.textContent||'')`);};
console.log("shipping Cairo  :", await ship("القاهرة"));
console.log("shipping Aswan  :", await ship("أسوان"));
console.log("shipping Matrouh:", await ship("مطروح"));

await go(`${base}/order.html?number=DK-TRACK1`);
await evl(`localStorage.setItem('dukkan:orders', JSON.stringify([{number:'DK-TRACK1',date:new Date().toISOString(),name:'علي',phone:'01273474911',governorate:'البحيرة',city:'دمنهور',address:'شارع الجيش 12',items:[{id:'iphone-13-pro',name:'آيفون',qty:1,price:54900}],subtotal:54900,shipping:0,total:54900,status:'shipped',tracking:'12345678901',payment:{method:'cod',state:'pending_cod'},zone:{id:'delta',ar:'الإسكندرية والدلتا',en:'Alexandria and the Delta',daysAr:'24-48 ساعة',daysEn:'24-48 hours'}}])); sessionStorage.setItem('dukkan:own-order','DK-TRACK1'); location.reload(); return 1;`);
await sleep(1500);
console.log("tracking link:", await evl(`(()=>{const a=[...document.querySelectorAll('main a')].find(x=>/aramex|تتبع الشحنة|Track with/i.test(x.textContent+x.href));return a? a.textContent.trim()+' -> '+a.href : 'none';})()`));
const errs=ev.filter(e=>e.method==="Log.entryAdded"&&/refused|content security/i.test(e.params.entry.text)).map(e=>e.params.entry.text.slice(0,120));
console.log("csp:", errs.length? errs : "clean");
ws.close(); chrome.kill();
