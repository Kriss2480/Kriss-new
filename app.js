// R56 OBD2 diagnostics - Web Bluetooth ELM327 + demo mode
const $=s=>document.querySelector(s);
let device=null,rx=null,tx=null,buffer="",pending=null,demo=false,polling=null;

const PIDS=[
 {pid:"010C",name:"Engine RPM",unit:"rpm",parse:b=>((b[0]*256)+b[1])/4,max:7000},
 {pid:"010D",name:"Road speed",unit:"km/h",parse:b=>b[0],max:240},
 {pid:"0105",name:"Coolant temp",unit:"°C",parse:b=>b[0]-40,max:130},
 {pid:"010F",name:"Intake air temp",unit:"°C",parse:b=>b[0]-40,max:80},
 {pid:"010B",name:"Manifold pressure",unit:"kPa",parse:b=>b[0],max:255},
 {pid:"0111",name:"Throttle position",unit:"%",parse:b=>Math.round(b[0]*100/255),max:100},
 {pid:"0104",name:"Engine load",unit:"%",parse:b=>Math.round(b[0]*100/255),max:100},
 {pid:"0106",name:"Short fuel trim B1",unit:"%",parse:b=>Math.round((b[0]-128)*100/128),max:25},
 {pid:"0107",name:"Long fuel trim B1",unit:"%",parse:b=>Math.round((b[0]-128)*100/128),max:25},
 {pid:"0110",name:"Air flow (MAF)",unit:"g/s",parse:b=>(((b[0]*256)+b[1])/100).toFixed(1),max:200},
 {pid:"010E",name:"Ignition timing",unit:"°",parse:b=>(b[0]/2)-64,max:60},
 {pid:"012F",name:"Fuel level",unit:"%",parse:b=>Math.round(b[0]*100/255),max:100},
 {pid:"0142",name:"Control module voltage",unit:"V",parse:b=>(((b[0]*256)+b[1])/1000).toFixed(2),max:16},
 {pid:"015C",name:"Oil temp (if supported)",unit:"°C",parse:b=>b[0]-40,max:150}
];

function log(m){const el=$("#log");el.textContent+=m+"\n";el.scrollTop=el.scrollHeight;}
function setStatus(m){$("#status").textContent=m;}

function buildGauges(){
 $("#gauges").innerHTML=PIDS.map((p,i)=>`
  <div class="gauge"><div class="gname">${p.name}</div>
  <div class="gval" id="gv${i}">--</div><div class="gunit">${p.unit}</div>
  <div class="bar"><div id="gb${i}"></div></div></div>`).join("");
}

async function connect(){
 try{
  setStatus("Pick your ELM327 adapter…");
  device=await navigator.bluetooth.requestDevice({
   acceptAllDevices:true,
   optionalServices:["0000fff0-0000-1000-8000-00805f9b34fb","0000ffe0-0000-1000-8000-00805f9b34fb","6e400001-b5a3-f393-e0a9-e50e24dcca9e"]
  });
  const server=await device.gatt.connect();
  // Try common ELM327 BLE services
  const services=await server.getPrimaryServices();
  for(const s of services){
   const chars=await s.getCharacteristics();
   for(const c of chars){
    if(c.properties.notify) rx=c;
    if(c.properties.write||c.properties.writeWithoutResponse) tx=c;
   }
  }
  if(!rx||!tx) throw new Error("No ELM327 serial characteristics found on this adapter.");
  await rx.startNotifications();
  rx.addEventListener("characteristicvaluechanged",e=>{
   buffer+=new TextDecoder().decode(e.target.value);
   if(buffer.includes(">")&&pending){const r=buffer;buffer="";pending(r);pending=null;}
  });
  demo=false;
  for(const cmd of ["ATZ","ATE0","ATL0","ATS0","ATH0","ATSP0"]) log(cmd+": "+(await send(cmd)).trim());
  setStatus("Connected to "+(device.name||"ELM327"));
  startPolling();
 }catch(e){setStatus("Connection failed: "+e.message);log("ERROR "+e.message);}
}

function send(cmd){
 if(demo) return Promise.resolve(demoResponse(cmd));
 return new Promise(async(res,rej)=>{
  pending=res;
  try{await tx.writeValue(new TextEncoder().encode(cmd+"\r"));}
  catch(e){pending=null;rej(e);}
  setTimeout(()=>{if(pending){pending=null;res(buffer||"NO DATA");buffer="";}},3000);
 });
}

function demoResponse(cmd){
 const t=Date.now()/1000;
 const rpm=Math.round(850+Math.abs(Math.sin(t/2))*3200);
 const bytes={
  "010C":[Math.floor(rpm*4/256),Math.floor(rpm*4%256)],
  "010D":[Math.round(Math.abs(Math.sin(t/3))*70)],
  "0105":[132],"010F":[55],"010B":[101+Math.round(Math.sin(t/2)*60)],
  "0111":[40+Math.round(Math.abs(Math.sin(t/2))*120)],"0104":[60],
  "0106":[130],"0107":[126],"0110":[2,88],"010E":[150],"012F":[170],
  "0142":[55,120],"015C":[145]
 };
 if(cmd==="03") return "43 01 71 03 00 00 00 >";
 if(cmd==="04") return "44 >";
 if(cmd==="07") return "47 00 00 >";
 if(cmd==="0A") return "4A 00 00 >";
 if(cmd==="0202") return "42 02 01 71 >";
 if(cmd==="0902") return "49 02 01 57 4D 57 53 56 33 43 35 30 54 58 31 32 33 34 35 36 >";
 if(cmd==="0101") return "41 01 00 07 65 00 >";
 if(cmd==="05") return "45 >";
 if(cmd==="06") return "46 >";
 if(bytes[cmd]) return "41 "+cmd.slice(2)+" "+bytes[cmd].map(b=>b.toString(16).padStart(2,"0").toUpperCase()).join(" ")+" >";
 return "OK >";
}

function parsePidResponse(resp,pid){
 const hex=resp.replace(/[^0-9A-Fa-f]/g," ").split(/\s+/).filter(Boolean);
 const marker=(0x40+parseInt(pid.slice(0,2),16)).toString(16).toUpperCase().padStart(2,"0");
 const code=pid.slice(2).toUpperCase();
 for(let i=0;i<hex.length-1;i++){
  if(hex[i].toUpperCase()===marker&&hex[i+1].toUpperCase()===code)
   return hex.slice(i+2).map(h=>parseInt(h,16));
 }
 return null;
}

async function pollOnce(){
 for(let i=0;i<PIDS.length;i++){
  const p=PIDS[i];
  try{
   const resp=await send(p.pid);
   const b=parsePidResponse(resp,p.pid);
   if(b&&b.length){
    const v=p.parse(b);
    $("#gv"+i).textContent=v;
    const pct=Math.max(0,Math.min(100,(Math.abs(v)/p.max)*100));
    $("#gb"+i).style.width=pct+"%";
   }
  }catch(e){/* keep polling */}
 }
}
function startPolling(){stopPolling();pollOnce();polling=setInterval(pollOnce,2500);}
function stopPolling(){if(polling)clearInterval(polling);polling=null;}

const DTC_LETTERS=["P","C","B","U"];
function decodeDtcs(resp){
 const hex=resp.replace(/[^0-9A-Fa-f]/g," ").split(/\s+/).filter(Boolean).map(h=>parseInt(h,16));
 const start=hex.indexOf(0x43);
 if(start<0) return [];
 const out=[];
 for(let i=start+1;i+1<hex.length;i+=2){
  const a=hex[i],b=hex[i+1];
  if(a===0&&b===0) continue;
  const code=DTC_LETTERS[(a>>6)&3]+((a>>4)&3)+ (a&0x0F).toString(16).toUpperCase()
    + ((b>>4)&0x0F).toString(16).toUpperCase() + (b&0x0F).toString(16).toUpperCase();
  out.push(code);
 }
 return out;
}

async function readDtcs(){
 setStatus("Reading fault codes…");
 const resp=await send("03");
 log("03: "+resp.trim());
 const codes=decodeDtcs(resp);
 const hints=window.R56_DTC_HINTS||{};
 $("#dtcs").innerHTML=codes.length?codes.map(c=>
  `<div class="dtc"><strong>${c}</strong><span>${hints[c]||"Generic OBD2 code - search the code with your engine (N14/N18) for MINI-specific causes."}</span></div>`).join("")
  :"<p>No stored fault codes reported.</p>";
 setStatus("Fault code read complete.");
}

async function clearDtcs(){
 if(!confirm("Clear fault codes? This also clears freeze-frame data and resets readiness monitors. Only clear after recording the codes."))return;
 const resp=await send("04");
 log("04: "+resp.trim());
 $("#dtcs").innerHTML="<p>Clear command sent. Re-read codes after a drive cycle.</p>";
 setStatus("Fault codes cleared (command sent).");
}

async function special(cmd,label){
 setStatus("Running "+label+"…");
 const resp=await send(cmd);
 log(cmd+": "+resp.trim());
 let extra="";
 if(cmd==="07"||cmd==="0A"){
  const codes=decodeDtcs(resp.replace(/^4[7A]/,"43"));
  extra=codes.length?"<p><strong>Codes:</strong> "+codes.join(", ")+"</p>":"<p>No codes reported.</p>";
 }
 if(cmd==="0902"){
  const hex=resp.replace(/[^0-9A-Fa-f]/g," ").split(/\s+/).filter(Boolean);
  const chars=hex.map(h=>parseInt(h,16)).filter(n=>n>=32&&n<127).map(n=>String.fromCharCode(n)).join("");
  const vin=chars.match(/[A-HJ-NPR-Z0-9]{17}/);
  extra="<p><strong>VIN:</strong> "+(vin?vin[0]:"not decoded from response")+"</p>";
 }
 $("#specialOut").innerHTML="<div class='dtc'><strong>"+label+"</strong><span>"+resp.trim()+"</span></div>"+extra;
 setStatus(label+" complete.");
}
function renderServiceFunctions(){
 $("#serviceFunctions").innerHTML=(window.R56_SERVICE_FUNCTIONS||[]).map(f=>
  `<div class="dtc"><strong>${f.executable?"In app":"BMW tool"}</strong><span><b>${f.name}</b> — ${f.tool}. ${f.safety}</span></div>`).join("");
}
function renderModules(){
 const q=($("#moduleSearch").value||"").toLowerCase();
 $("#modules").innerHTML=(window.R56_MODULES||[])
  .filter(m=>!q||JSON.stringify(m).toLowerCase().includes(q))
  .map(m=>`<article class="module"><h3>${m.code} — ${m.name}</h3>
   <p><strong>Variants:</strong> ${m.variants}<br><strong>Bus:</strong> ${m.bus}</p>
   <p>${m.notes}</p>
   ${m.coding.length?`<p><strong>Coding options:</strong></p><ul>${m.coding.map(c=>`<li>${c}</li>`).join("")}</ul>`:"<p>No common coding options.</p>"}
  </article>`).join("");
}
function renderModels(){
 $("#models").innerHTML=(window.R56_MODELS||[]).map(m=>
  `<div class="dtc"><strong>${m.model}</strong><span>${m.years} — ${m.engines}</span></div>`).join("");
}

document.addEventListener("DOMContentLoaded",()=>{
 buildGauges();renderModules();renderModels();renderServiceFunctions();
 $("#readPending").onclick=()=>special("07","Pending codes");
 $("#readPermanent").onclick=()=>special("0A","Permanent codes");
 $("#readFreeze").onclick=()=>special("0202","Freeze frame");
 $("#readVin").onclick=()=>special("0902","VIN");
 $("#readReadiness").onclick=()=>special("0101","Readiness monitors");
 $("#o2Tests").onclick=()=>special("05","Oxygen sensor tests");
 $("#monitorTests").onclick=()=>special("06","On-board monitors");
 $("#connect").onclick=connect;
 $("#demo").onclick=()=>{demo=true;setStatus("Demo mode - simulated Cooper S data");startPolling();};
 $("#stop").onclick=()=>{stopPolling();setStatus("Polling stopped.");};
 $("#readDtc").onclick=readDtcs;
 $("#clearDtc").onclick=clearDtcs;
 $("#moduleSearch").oninput=renderModules;
 if(!navigator.bluetooth) $("#btNote").textContent="Web Bluetooth is not available in this browser. Use Chrome/Edge on Android or desktop, or use Demo mode. iPhone Safari does not support Web Bluetooth - a native app or a Wi-Fi ELM327 adapter is needed there.";
});
