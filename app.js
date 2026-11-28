const $ = id => document.getElementById(id);
const logs = $("logs");
let running = false;
function addLog(message, cls=""){const p=document.createElement("p");p.textContent=message;if(cls)p.className=cls;logs.appendChild(p);logs.scrollTop=logs.scrollHeight;}
function setProgress(n){$("progress").style.width=n+"%";$("percent").textContent=n+"%";}
function reset(){logs.innerHTML="";setProgress(0);$("stage").textContent="READY";$("resultTitle").textContent="Ready to start";$("resultText").textContent="Press Jailbreak to run the visual demo.";}
async function startDemo(){
 if(running)return;running=true;$("startBtn").disabled=true;reset();
 const steps=[
  ["Initializing Cleatine environment...",8],
  ["Checking device profile...",18],
  ["iOS version profile loaded",29],
  ["Preparing visual exploit sequence...",42],
  ["Kernel stage animation...",56],
  ["Building bootstrap preview...",70],
  ["Configuring package manager preview...",83],
  ["Finalizing demonstration...",94],
  ["Demo completed successfully",100]
 ];
 $("resultTitle").textContent="Process running";$("resultText").textContent="Please wait while the sequence completes.";
 for(let i=0;i<steps.length;i++){
   await new Promise(r=>setTimeout(r,650));
   addLog("[+] "+steps[i][0],i===steps.length-1?"success":"");
   setProgress(steps[i][1]);$("stage").textContent="STAGE "+(i+1)+" / "+steps.length;
 }
 addLog("[✓] Cleatine sequence finished","success");
 $("resultTitle").textContent="Process Complete";$("resultText").textContent="The visual sequence has finished.";
 $("deviceState").textContent="Demo complete";$("startBtn").disabled=false;running=false;
}
function showModal(title,body){$("modalTitle").textContent=title;$("modalBody").textContent=body;$("modal").classList.remove("hidden")}
$("startBtn").addEventListener("click",startDemo);
$("respringBtn").addEventListener("click",()=>showModal("Respring","This button is a visual preview only. A web app cannot respring or restart iOS."));
$("sileoBtn").addEventListener("click",()=>showModal("Package Manager","Sileo is not installed by this app. This is a visual package-manager preview."));
$("infoBtn").addEventListener("click",()=>showModal("About Cleatine","Cleatine is an interactive visual jailbreak simulator. It does not exploit vulnerabilities, install packages, or modify iOS."));
$("settingsBtn").addEventListener("click",()=>showModal("Settings","Cleatine v1.0.0 · Theme: Purple Night · Device profile: detected by browser preview."));
$("closeModal").addEventListener("click",()=>$("modal").classList.add("hidden"));
$("modal").addEventListener("click",e=>{if(e.target===$("modal"))$("modal").classList.add("hidden")});
const ua=navigator.userAgent;
$("deviceName").textContent=/iPhone/.test(ua)?"iPhone":"iOS device";
const match=ua.match(/OS (\d+)[_.](\d+)/);
$("iosVersion").textContent=match?`iOS ${match[1]}.${match[2]}`:"iOS version unavailable";
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
