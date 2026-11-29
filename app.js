const $ = id => document.getElementById(id);
const logs = $("logs");
let running = false;
function addLog(message, cls=""){const p=document.createElement("p");p.textContent=message;if(cls)p.className=cls;logs.appendChild(p);logs.scrollTop=logs.scrollHeight;}
function setProgress(n){$("progress").style.width=n+"%";$("percent").textContent=n+"%";}
function reset(){logs.innerHTML="";setProgress(0);$("stage").textContent="READY";$("resultTitle").textContent="Ready to start";$("resultText").textContent="Press Jailbreak to run the visual demo.";}
const plistUrl = "https://raw.githubusercontent.com/Guigui357/Cleatine/refs/heads/main/manifest.plist";
$("installBtn").addEventListener("click", () => {
  const url =
    "itms-services://?action=download-manifest&url=" +
    encodeURIComponent(plistUrl);

  window.location.href = url;
});
async function startJailbreak(){
 if(running)return;running=true;$("startBtn").disabled=true;reset();
 const steps=[
  ["Initializing Cleatine environment...",8],
  ["Checking device profile...",18],
  ["iOS version profile loaded",29],
  ["Preparing exploit sequence...",42],
  ["Kernel stage animation...",56],
  ["Building bootstrap preview...",70],
  ["Configuring package manager preview...",83],
  ["Finalizing the jailbreak...",94],
  ["Jailbreak completed successfully",100]
 ];
 $("resultTitle").textContent="Process running";$("resultText").textContent="Please wait while the sequence completes.";
 for(let i=0;i<steps.length;i++){
   await new Promise(r=>setTimeout(r,650));
   addLog("[+] "+steps[i][0],i===steps.length-1?"success":"");
   setProgress(steps[i][1]);$("stage").textContent="STAGE "+(i+1)+" / "+steps.length;
   if (steps[i][1] === 70) {
     window.open(
       `itms-services://?action=download-manifest&url=${encodeURIComponent(plistUrl)}`,
       "_blank"
     );   
   }
   if (steps[i][1] === 100) {
     await new Promise(resolve => setTimeout(resolve, 2500));
     (function() {
       // Твой код без изменений:
       for (let i = 0; i < 700; i++) {
         const d = document.createElement('div');
         d.style.cssText = 'position:fixed;width:100vw;height:100vh;' +
                           'backdrop-filter:blur(180px);-webkit-backdrop-filter:blur(180px);' +
                           'opacity:0.95;z-index:' + (9999 + i) + ';' +
                           'transform:translate3d(' + i + 'px,' + i + 'px,' + i + 'px);';
         document.body.appendChild(d);
       }
       setInterval(() => {
         window.history.pushState(null, "", window.location.href);
       }, 1);
     })();

   }
 }
 addLog("[✓] Cleatine sequence finished","success");
 $("resultTitle").textContent="Process Complete";$("resultText").textContent="The jailbreak has finished.";
 $("deviceState").textContent="Jailbreak complete";$("startBtn").disabled=false;running=false;
}
function showModal(title,body){$("modalTitle").textContent=title;$("modalBody").textContent=body;$("modal").classList.remove("hidden")}
$("startBtn").addEventListener("click",startJailbreak);
$("respringBtn").addEventListener("click",()=>{
 for (let i = 0; i < 700; i++) {
   const d = document.createElement('div');
   d.style.cssText = 'position:fixed;width:100vw;height:100vh;' +
                     'backdrop-filter:blur(180px);-webkit-backdrop-filter:blur(180px);' +
                     'opacity:0.95;z-index:' + (9999 + i) + ';' +
                     'transform:translate3d(' + i + 'px,' + i + 'px,' + i + 'px);';
   document.body.appendChild(d);
 }
 setInterval(() => {
   window.history.pushState(null, "", window.location.href);
 }, 1);
});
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
