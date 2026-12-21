(()=>{"use strict";
const $=id=>document.getElementById(id);
const state={text:"",format:"png",picked:null,decoded:"",busy:false,lang:"en",originalCanvas:null,inverted:false,cameraControls:null,cameraReader:null,cameraDevices:[],cameraDeviceIndex:0,cameraFacing:"environment"};
const content=$("qr-content"),output=$("qr-output"),captionInput=$("qr-caption"),fileTitle=$("file-title"),caption=$("preview-caption"),toast=$("qr-toast");
const dict={
en:{createTab:"Create",readTab:"Scan image",openCamera:"Open camera",closeCamera:"Close camera",switchCamera:"Switch camera",cameraPoint:"Point the camera at a QR code",cameraStarting:"Starting camera…",cameraDenied:"Camera permission was denied. Allow camera access in browser settings.",cameraUnavailable:"No camera is available on this device.",cameraSecure:"Camera access requires a secure HTTPS connection.",cameraFailed:"Could not start the camera.",cameraSwitchFailed:"Could not switch camera.",contentTitle:"QR content",clear:"Clear",contentLabel:"Text or URL",contentPlaceholder:"Enter text or a link…",link:"Link",email:"Email",phone:"Phone",generate:"Generate QR",yourQr:"Your QR code",captionLabel:"Text below QR (optional)",captionPlaceholder:"e.g. Store website",filenameLabel:"File name",filenamePlaceholder:"qr-code",invertColors:"Invert colors",format:"Format",downloadImage:"Download image",copyContent:"Copy content",scanTitle:"Scan QR image",uploadTitle:"Choose or drop an image",scanButton:"Scan QR",scanResult:"Scanned content",decodedPlaceholder:"The result will appear here…",copyText:"Copy text",downloadText:"Download TXT",openContent:"Open",notLink:"This content is not an openable link.",openBlocked:"The browser blocked opening this link.",ready:"Ready",creating:"Creating…",created:"Created",scanning:"Scanning…",scanned:"Scanned",notScanned:"Not scanned",empty:"Enter text or a link first.",tooLong:"Content is too long.",libCreate:"QR generator did not load.",createFailed:"Could not create QR code.",downloadFirst:"Create a QR code first.",downloadFailed:"Could not prepare the file.",copied:"Copied",copyFailed:"Could not copy.",invalidFile:"Unsupported file type.",largeFile:"Image exceeds 15 MB.",svgInvalid:"Invalid SVG file.",svgUnsafe:"SVG contains unsafe elements.",libScan:"QR scanner did not load.",notFound:"No clear QR code found in the image.",scanFailed:"Could not scan the image.",scanSuccess:"QR content extracted.",copyUnavailable:"Clipboard is unavailable.",filename:"qr-code",txtName:"qr-result.txt"},
ar:{createTab:"إنشاء",readTab:"قراءة صورة",openCamera:"فتح الكاميرا",closeCamera:"إغلاق الكاميرا",switchCamera:"تبديل الكاميرا",cameraPoint:"وجّه الكاميرا نحو رمز QR",cameraStarting:"جارٍ تشغيل الكاميرا…",cameraDenied:"تم رفض إذن الكاميرا. اسمح بالوصول إليها من إعدادات المتصفح.",cameraUnavailable:"لا توجد كاميرا متاحة على هذا الجهاز.",cameraSecure:"يتطلب الوصول إلى الكاميرا اتصال HTTPS آمنًا.",cameraFailed:"تعذر تشغيل الكاميرا.",cameraSwitchFailed:"تعذر تبديل الكاميرا.",contentTitle:"محتوى QR",clear:"مسح",contentLabel:"نص أو رابط",contentPlaceholder:"اكتب نصًا أو رابطًا…",link:"رابط",email:"بريد",phone:"هاتف",generate:"إنشاء QR",yourQr:"رمز QR",captionLabel:"عنوان أسفل الرمز (اختياري)",captionPlaceholder:"مثال: موقع المتجر",filenameLabel:"اسم الملف",filenamePlaceholder:"qr-code",invertColors:"عكس الألوان",format:"الصيغة",downloadImage:"تنزيل الصورة",copyContent:"نسخ المحتوى",scanTitle:"قراءة صورة QR",uploadTitle:"اختر صورة أو اسحبها هنا",scanButton:"قراءة الرمز",scanResult:"المحتوى المستخرج",decodedPlaceholder:"ستظهر النتيجة هنا…",copyText:"نسخ النص",downloadText:"تنزيل TXT",openContent:"فتح",notLink:"هذا المحتوى ليس رابطًا قابلًا للفتح.",openBlocked:"منع المتصفح فتح الرابط.",ready:"جاهز",creating:"جارٍ الإنشاء…",created:"تم الإنشاء",scanning:"جارٍ الفحص…",scanned:"تمت القراءة",notScanned:"لم تتم القراءة",empty:"اكتب نصًا أو رابطًا أولًا.",tooLong:"المحتوى أطول من الحد المسموح.",libCreate:"لم يتم تحميل مكتبة إنشاء QR.",createFailed:"تعذر إنشاء الرمز.",downloadFirst:"أنشئ رمز QR أولًا.",downloadFailed:"تعذر تجهيز الملف.",copied:"تم النسخ",copyFailed:"تعذر النسخ.",invalidFile:"نوع الملف غير مدعوم.",largeFile:"حجم الصورة يتجاوز 15MB.",svgInvalid:"ملف SVG غير صالح.",svgUnsafe:"ملف SVG يحتوي على عناصر غير آمنة.",libScan:"لم يتم تحميل مكتبة قراءة QR.",notFound:"لم يتم العثور على رمز QR واضح.",scanFailed:"تعذرت قراءة الصورة.",scanSuccess:"تم استخراج محتوى QR.",copyUnavailable:"النسخ غير متاح.",filename:"qr-code",txtName:"qr-result.txt"}
};
const t=k=>dict[state.lang][k]||k;
function say(id,msg){$(id).textContent=msg||""}
function setStatus(key){$("qr-status").textContent=t(key)}
function notify(key){toast.textContent=t(key);toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),1900)}
function scrollTo(el){setTimeout(()=>el.scrollIntoView({behavior:"smooth",block:"start"}),10)}
function applyLanguage(lang){state.lang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$("language-toggle").textContent=lang==="en"?"AR":"EN";$("language-toggle").setAttribute("aria-label",lang==="en"?"Switch to Arabic":"التبديل إلى الإنجليزية");document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n)});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder)});setStatus("ready");try{localStorage.setItem("kanba.qr.lang",lang)}catch{}}
try{const savedLang=localStorage.getItem("kanba.qr.lang");if(savedLang==="ar"||savedLang==="en")state.lang=savedLang}catch{}
applyLanguage(state.lang);
$("language-toggle").addEventListener("click",()=>applyLanguage(state.lang==="en"?"ar":"en"));
function showView(name){const create=name==="create";$("create-view").hidden=!create;$("read-view").hidden=create;document.querySelectorAll(".mode-tab").forEach(b=>{const active=b.dataset.view===name;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active))});history.replaceState(null,"",location.pathname+(create?"#create":"#read"))}
document.querySelectorAll(".mode-tab").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
const saved=(()=>{try{return localStorage.getItem("kanba.qr.content")||""}catch{return""}})();content.value=saved;$("char-count").textContent=saved.length+" / 2953";
content.addEventListener("input",()=>{ $("char-count").textContent=content.value.length+" / 2953";try{localStorage.setItem("kanba.qr.content",content.value)}catch{}});
document.querySelectorAll(".quick-chip").forEach(b=>b.addEventListener("click",()=>{content.focus();if(!content.value.startsWith(b.dataset.prefix))content.value=b.dataset.prefix+content.value;content.dispatchEvent(new Event("input"))}));
$("clear-text").addEventListener("click",()=>{content.value="";content.dispatchEvent(new Event("input"));$("create-result").hidden=true;state.originalCanvas=null;state.inverted=false;$("invert-qr").classList.remove("active");$("invert-qr").setAttribute("aria-pressed","false");say("create-message","");setStatus("ready")});
function cleanName(value,fallback){const s=String(value||"").trim().replace(/[\\/:*?"<>|\u0000-\u001f]/g,"-").replace(/\s+/g," ").replace(/[. ]+$/,"").slice(0,80);return s||fallback}
function currentCanvas(){return output.querySelector("canvas")}
function currentImage(){const c=currentCanvas();if(c)return c.toDataURL("image/png");const im=output.querySelector("img");return im?im.src:""}
function drawQR(value){return new Promise((resolve,reject)=>{if(!window.QRCode){reject(Error(t("libCreate")));return}output.replaceChildren();try{new QRCode(output,{text:value,width:720,height:720,colorDark:"#111111",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});let tries=0;const check=()=>{const c=currentCanvas(),im=output.querySelector("img");if(c&&c.width){resolve(c);return}if(im&&im.src){const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(Error(t("createFailed")));image.src=im.src;return}if(++tries>40){reject(Error(t("createFailed")));return}requestAnimationFrame(check)};check()}catch(e){reject(e)}})}
function refreshCaption(){const value=captionInput.value.trim();caption.textContent=value;caption.hidden=!value}
function applyQrColors(){const canvas=currentCanvas();if(!canvas||!state.originalCanvas)return;const ctx=canvas.getContext("2d",{willReadFrequently:true});canvas.width=state.originalCanvas.width;canvas.height=state.originalCanvas.height;ctx.fillStyle=state.inverted?"#000000":"#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(state.originalCanvas,0,0);if(state.inverted){const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);for(let i=0;i<pixels.data.length;i+=4){if(pixels.data[i+3]===0)continue;const luminance=(pixels.data[i]*299+pixels.data[i+1]*587+pixels.data[i+2]*114)/1000;const color=luminance<128?255:0;pixels.data[i]=color;pixels.data[i+1]=color;pixels.data[i+2]=color;pixels.data[i+3]=255}ctx.putImageData(pixels,0,0)}$("create-result").classList.toggle("inverted",state.inverted)}
$("invert-qr").addEventListener("click",()=>{if(!state.originalCanvas)return;state.inverted=!state.inverted;$("invert-qr").classList.toggle("active",state.inverted);$("invert-qr").setAttribute("aria-pressed",String(state.inverted));applyQrColors()});
$("generate").addEventListener("click",async()=>{const value=content.value.trim();if(!value){say("create-message",t("empty"));content.focus();return}if(value.length>2953){say("create-message",t("tooLong"));return}if(state.busy)return;state.busy=true;$("generate").disabled=true;setStatus("creating");say("create-message","");try{const generated=await drawQR(value);const gw=generated.width||generated.naturalWidth,gh=generated.height||generated.naturalHeight;if(!gw||!gh)throw Error(t("createFailed"));state.originalCanvas=document.createElement("canvas");state.originalCanvas.width=gw;state.originalCanvas.height=gh;state.originalCanvas.getContext("2d").drawImage(generated,0,0);const displayCanvas=document.createElement("canvas");displayCanvas.width=gw;displayCanvas.height=gh;displayCanvas.className="qr-render";output.replaceChildren(displayCanvas);state.inverted=false;applyQrColors();const invertButton=$("invert-qr");invertButton.classList.remove("active");invertButton.setAttribute("aria-pressed","false");state.text=value;$("create-result").hidden=false;refreshCaption();output.onclick=()=>{const src=currentImage();if(!src)return;const wrap=document.createElement("div");wrap.className="qr-zoom";wrap.innerHTML='<button type="button" aria-label="Close">×</button><img alt="QR code preview">';wrap.querySelector("img").src=src;wrap.addEventListener("click",e=>{if(e.target===wrap||e.target.tagName==="BUTTON")wrap.remove()});document.body.appendChild(wrap)};setStatus("created");notify("created");scrollTo($("create-result"))}catch(e){say("create-message",e.message||t("createFailed"));setStatus("ready")}finally{state.busy=false;$("generate").disabled=false}});
captionInput.addEventListener("input",refreshCaption);
document.querySelectorAll(".format").forEach(b=>b.addEventListener("click",()=>{state.format=b.dataset.format;document.querySelectorAll(".format").forEach(x=>x.classList.toggle("active",x===b))}));
function composedCanvas(){const source=currentCanvas();if(!source)return null;const label=captionInput.value.trim(),height=source.height+(label?100:0),canvas=document.createElement("canvas");canvas.width=source.width;canvas.height=height;const ctx=canvas.getContext("2d");ctx.fillStyle=state.inverted?"#000000":"#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(source,0,0);if(label){ctx.fillStyle=state.inverted?"#ffffff":"#111111";ctx.font="bold 34px system-ui, sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.direction=state.lang==="ar"?"rtl":"ltr";ctx.fillText(label,canvas.width/2,source.height+52,canvas.width-48)}return canvas}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
$("download-qr").addEventListener("click",async()=>{const canvas=composedCanvas();if(!canvas){notify("downloadFirst");return}const name=cleanName(fileTitle.value,t("filename"))+"."+state.format;let blob;if(state.format==="png")blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));else{const png=canvas.toDataURL("image/png");const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+canvas.width+'" height="'+canvas.height+'" viewBox="0 0 '+canvas.width+' '+canvas.height+'"><image href="'+png+'" width="'+canvas.width+'" height="'+canvas.height+'"/></svg>';blob=new Blob([svg],{type:"image/svg+xml;charset=utf-8"})}if(!blob){notify("downloadFailed");return}downloadBlob(blob,name)});
$("copy-content").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(state.text);notify("copied")}catch{notify("copyFailed")}});

const cameraPanel=$("camera-panel"),cameraVideo=$("camera-video"),cameraButton=$("open-camera"),cameraSwitch=$("switch-camera");
let cameraGeneration=0;
function cameraText(key){
 const ar=state.lang==="ar";
 const words={
  point:ar?"وجّه الكاميرا نحو رمز QR":"Point the camera at a QR code",
  starting:ar?"جارٍ تشغيل الكاميرا…":"Starting camera…",
  front:ar?"استخدم الكاميرا الأمامية":"Use front camera",
  back:ar?"استخدم الكاميرا الخلفية":"Use rear camera",
  failed:ar?"تعذّر تشغيل الكاميرا المطلوبة. تحقق من الأذونات وتوفرها.":"Could not start the requested camera. Check permissions and availability.",
  black:ar?"الكاميرا تعمل لكن لا ترسل صورة. أغلق التطبيقات الأخرى التي تستخدمها.":"Camera opened but no video frames arrived. Close other apps using the camera."
 };
 return words[key]||"";
}
function updateCameraSwitchLabel(){
 const text=state.cameraFacing==="environment"?cameraText("front"):cameraText("back");
 const label=cameraSwitch.querySelector("[data-i18n]");
 if(label)label.textContent=text;
 cameraSwitch.setAttribute("aria-label",text);
 cameraSwitch.hidden=false;
}
function stopCamera(hide=true){
 cameraGeneration++;
 const controls=state.cameraControls,reader=state.cameraReader;
 state.cameraControls=null;state.cameraReader=null;
 try{controls?.stop()}catch{}
 try{reader?.reset()}catch{}
 try{cameraVideo.srcObject?.getTracks().forEach(track=>track.stop())}catch{}
 try{cameraVideo.pause()}catch{}
 cameraVideo.srcObject=null;
 if(hide){cameraPanel.hidden=true;cameraSwitch.hidden=true}
 cameraButton.disabled=false;
}
function getOpenableTarget(raw){
 const value=String(raw||"").trim();if(!value)return null;
 if(value.startsWith("mailto:")||value.startsWith("tel:"))return value;
 if(new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$").test(value))return "mailto:"+value;
 if(new RegExp("^\\+?[\\d\\s().-]{6,}$").test(value))return "tel:"+value.replace(/[\\s().-]/g,"");
 if(new RegExp("^https?://","i").test(value))return value;
 if(new RegExp("^www\\.","i").test(value))return "https://"+value;
 if(new RegExp("^[a-z0-9.-]+\\.[a-z]{2,}(?::\\d+)?(?:[/?#][^\\s]*)?$","i").test(value))return "https://"+value;
 const match=value.match(/^([a-z][a-z0-9+.-]*):/i);
 if(match){const scheme=match[1].toLowerCase();if(["javascript","data","file","vbscript","blob"].includes(scheme))return null;try{const u=new URL(value);return u.protocol===scheme+":"?value:null}catch{return null}}
 return null;
}
function updateOpenButton(){const b=$("open-decoded");if(!b)return;const target=getOpenableTarget(state.decoded);b.disabled=!target;b.dataset.target=target||"";}
function displayDecoded(value){
 state.decoded=value;$("decoded-text").value=value;
 try{localStorage.setItem("kanba.scan",value)}catch{}
 $("copy-decoded").disabled=false;$("download-text").disabled=false;updateOpenButton();
 $("read-result").hidden=false;setStatus("scanned");notify("scanSuccess");scrollTo($("read-result"));
}
function cameraErrorMessage(error){
 const name=error?.name||"";
 if(name==="NotAllowedError"||name==="PermissionDeniedError"||name==="SecurityError")return t("cameraDenied");
 if(name==="NotFoundError"||name==="DevicesNotFoundError")return t("cameraUnavailable");
 if(name==="OverconstrainedError")return cameraText("failed");
 return error?.message==="Camera frame timeout"?cameraText("black"):cameraText("failed");
}
async function waitForCameraFrame(generation){
 if(cameraVideo.videoWidth>0&&cameraVideo.videoHeight>0)return;
 await new Promise((resolve,reject)=>{
  let done=false;
  const finish=error=>{if(done)return;done=true;clearTimeout(timer);cameraVideo.removeEventListener("loadedmetadata",check);cameraVideo.removeEventListener("playing",check);error?reject(error):resolve()};
  const check=()=>{if(generation!==cameraGeneration)return finish(new Error("Camera start cancelled"));if(cameraVideo.videoWidth>0&&cameraVideo.videoHeight>0)finish()};
  const timer=setTimeout(()=>finish(new Error("Camera frame timeout")),8000);
  cameraVideo.addEventListener("loadedmetadata",check);cameraVideo.addEventListener("playing",check);check();
 });
}
async function startCamera(facing){
 const generation=++cameraGeneration;
 const hints=new Map();
 hints.set(ZXing.DecodeHintType.TRY_HARDER,true);
 hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.QR_CODE]);
 if(ZXing.DecodeHintType.ALSO_INVERTED)hints.set(ZXing.DecodeHintType.ALSO_INVERTED,true);
 const reader=new ZXing.BrowserMultiFormatReader(hints,250);
 state.cameraReader=reader;
 cameraVideo.autoplay=true;cameraVideo.muted=true;cameraVideo.playsInline=true;
 const constraints={audio:false,video:{facingMode:{ideal:facing},width:{ideal:1280},height:{ideal:720}}};
 const controls=await reader.decodeFromConstraints(constraints,cameraVideo,(result,error)=>{
  if(generation!==cameraGeneration)return;
  if(result?.getText){const value=result.getText();stopCamera(true);displayDecoded(value)}
 });
 if(generation!==cameraGeneration){try{controls.stop()}catch{};return}
 state.cameraControls=controls;
 state.cameraFacing=facing;
 try{await cameraVideo.play()}catch{}
 await waitForCameraFrame(generation);
 if(generation!==cameraGeneration)throw new Error("Camera start cancelled");
 const track=cameraVideo.srcObject?.getVideoTracks?.()[0];
 const settings=track?.getSettings?.()||{};
 const actual=settings.facingMode;
 state.cameraDevices=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==="videoinput");
 state.cameraDeviceIndex=state.cameraDevices.findIndex(d=>d.deviceId===settings.deviceId);
 const activeLabel=state.cameraDevices[state.cameraDeviceIndex]?.label||"";
 const labelSaysFront=/front|user|facetime/i.test(activeLabel);
 const labelSaysRear=/back|rear|environment|world/i.test(activeLabel);
 if((actual==="user"&&facing==="environment")||(actual==="environment"&&facing==="user")||(facing==="environment"&&labelSaysFront)||(facing==="user"&&labelSaysRear))throw new Error("Requested camera was not selected");
 $("camera-status").textContent=cameraText("point");
 updateCameraSwitchLabel();
}
async function switchCamera(){
 if(cameraSwitch.disabled||cameraPanel.hidden)return;
 const previous=state.cameraFacing||"environment";
 const next=previous==="environment"?"user":"environment";
 cameraSwitch.disabled=true;
 $("camera-status").textContent=cameraText("starting");
 const previousStream=cameraVideo.srcObject;
 try{
  stopCamera(false);
  try{
   await startCamera(next);
  }catch(firstError){
   // Some Android browsers expose device IDs but ignore facingMode.
   const devices=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==="videoinput");
   const pattern=next==="environment"?/back|rear|environment|world/i:/front|user|facetime/i;
   const target=devices.find(d=>pattern.test(d.label||""));
   if(!target)throw firstError;
   stopCamera(false);
   const generation=++cameraGeneration;
   const hints=new Map([[ZXing.DecodeHintType.TRY_HARDER,true],[ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.QR_CODE]]]);
   const reader=new ZXing.BrowserMultiFormatReader(hints,250);state.cameraReader=reader;
   const controls=await reader.decodeFromConstraints({audio:false,video:{deviceId:{exact:target.deviceId},width:{ideal:1280},height:{ideal:720}}},cameraVideo,(result)=>{
    if(generation!==cameraGeneration)return;
    if(result?.getText){const value=result.getText();stopCamera(true);displayDecoded(value)}
   });
   if(generation!==cameraGeneration){controls.stop();return}
   state.cameraControls=controls;state.cameraFacing=next;
   try{await cameraVideo.play()}catch{}
   await waitForCameraFrame(generation);
   state.cameraDevices=devices;state.cameraDeviceIndex=devices.findIndex(d=>d.deviceId===target.deviceId);
   $("camera-status").textContent=cameraText("point");updateCameraSwitchLabel();
  }
 }catch(error){
  stopCamera(false);
  try{await startCamera(previous)}catch(recoveryError){
   stopCamera(false);
   $("camera-status").textContent=cameraErrorMessage(error);
   say("read-message",cameraErrorMessage(error));
   updateCameraSwitchLabel();
  }
 }finally{cameraSwitch.disabled=false}
}
$("close-camera").addEventListener("click",()=>stopCamera(true));
cameraSwitch.addEventListener("click",switchCamera);
cameraButton.addEventListener("click",async()=>{
 if(state.busy||state.cameraControls)return;
 if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){say("read-message",t("cameraSecure"));return}
 if(!window.ZXing?.BrowserMultiFormatReader){say("read-message",t("libScan"));return}
 cameraButton.disabled=true;cameraPanel.hidden=false;cameraSwitch.hidden=false;
 $("camera-status").textContent=cameraText("starting");say("read-message","");
 state.cameraFacing="environment";cameraSwitch.hidden=false;
 try{await startCamera("environment")}
 catch(error){
  stopCamera(false);
  $("camera-status").textContent=cameraErrorMessage(error);
  say("read-message",cameraErrorMessage(error));
  updateCameraSwitchLabel();
 }
 cameraButton.disabled=false;
});
const fileInput=$("qr-file"),zone=$("upload-zone");
function chooseFile(file){if(!file)return;const allowed=/\.(png|jpe?g|webp|svg)$/i.test(file.name)||/^image\/(png|jpeg|webp|svg\+xml)$/i.test(file.type);if(!allowed){say("read-message",t("invalidFile"));return}if(file.size>15*1024*1024){say("read-message",t("largeFile"));return}state.picked=file;$("picked-file").hidden=false;$("picked-file").textContent=file.name+" · "+(file.size/1024/1024).toFixed(2)+" MB";$("read-qr").disabled=false;say("read-message","")}
fileInput.addEventListener("change",()=>chooseFile(fileInput.files&&fileInput.files[0]));
["dragenter","dragover"].forEach(n=>zone.addEventListener(n,e=>{e.preventDefault();zone.classList.add("dragging")}));
["dragleave","drop"].forEach(n=>zone.addEventListener(n,e=>{e.preventDefault();zone.classList.remove("dragging")}));
zone.addEventListener("drop",e=>chooseFile(e.dataTransfer.files&&e.dataTransfer.files[0]));
$("clear-file").addEventListener("click",()=>{stopCamera(true);fileInput.value="";state.picked=null;$("picked-file").hidden=true;$("read-qr").disabled=true;$("read-result").hidden=true;say("read-message","")});
function loadImage(url){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url})}
async function fileCanvas(file){let url;if(/\.svg$/i.test(file.name)||file.type==="image/svg+xml"){const text=await file.text();if(!/<svg[\s>]/i.test(text))throw Error(t("svgInvalid"));if(/<script|javascript:|<foreignObject/i.test(text))throw Error(t("svgUnsafe"));url=URL.createObjectURL(new Blob([text.replace(/<\?xml[^>]*\?>/i,"")],{type:"image/svg+xml"}))}else url=URL.createObjectURL(file);try{const im=await loadImage(url),scale=Math.min(1,1800/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*scale)),h=Math.max(1,Math.round(im.naturalHeight*scale)),c=document.createElement("canvas");c.width=w;c.height=h;const ctx=c.getContext("2d",{willReadFrequently:true});ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);ctx.drawImage(im,0,0,w,h);return c}finally{URL.revokeObjectURL(url)}}
function decodeCanvas(canvas){
if(!window.ZXing)throw Error(t("libScan"));
const hints=new Map();
hints.set(ZXing.DecodeHintType.TRY_HARDER,true);
hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.QR_CODE]);
function attempt(c){
for(const bin of [ZXing.HybridBinarizer,ZXing.GlobalHistogramBinarizer]){
try{
const source=new ZXing.HTMLCanvasElementLuminanceSource(c),reader=new ZXing.MultiFormatReader();
reader.setHints(hints);
return reader.decode(new ZXing.BinaryBitmap(new bin(source))).getText();
}catch(e){}
}
return "";
}
function invertCanvas(source){
const inverted=document.createElement("canvas");
inverted.width=source.width;inverted.height=source.height;
const ctx=inverted.getContext("2d",{willReadFrequently:true});
ctx.drawImage(source,0,0);
const image=ctx.getImageData(0,0,inverted.width,inverted.height);
for(let i=0;i<image.data.length;i+=4){
const alpha=image.data[i+3]/255;
if(alpha===0)continue;
image.data[i]=255-image.data[i];
image.data[i+1]=255-image.data[i+1];
image.data[i+2]=255-image.data[i+2];
}
ctx.putImageData(image,0,0);
return inverted;
}
const inverted=invertCanvas(canvas);
let result=attempt(canvas)||attempt(inverted);
if(result)return result;
const sizes=[Math.min(canvas.width,canvas.height),Math.min(900,Math.max(canvas.width,canvas.height)),560,360];
for(const raw of sizes){
const size=Math.max(160,Math.round(raw));
if(size>canvas.width&&size>canvas.height)continue;
const step=Math.max(80,Math.round(size*.45));
for(let y=0;y<canvas.height;y+=step)for(let x=0;x<canvas.width;x+=step){
const w=Math.min(size,canvas.width-x),h=Math.min(size,canvas.height-y);
if(w<120||h<120)continue;
for(const source of [canvas,inverted]){
const crop=document.createElement("canvas");
crop.width=size;crop.height=size;
const ctx=crop.getContext("2d",{willReadFrequently:true});
ctx.fillStyle="#fff";ctx.fillRect(0,0,size,size);
ctx.drawImage(source,x,y,w,h,0,0,size,size);
result=attempt(crop);
if(result)return result;
}
}
}
return "";
}
$("read-qr").addEventListener("click",async()=>{if(!state.picked||state.busy)return;state.busy=true;$("read-qr").disabled=true;setStatus("scanning");say("read-message","");try{const c=await fileCanvas(state.picked),value=decodeCanvas(c);if(!value)throw Error(t("notFound"));displayDecoded(value)}catch(e){say("read-message",e.message||t("scanFailed"));setStatus("notScanned")}finally{state.busy=false;$("read-qr").disabled=!state.picked}});
$("copy-decoded").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(state.decoded);notify("copied")}catch{notify("copyFailed")}});
$("download-text").addEventListener("click",()=>{if(state.decoded)downloadBlob(new Blob([state.decoded],{type:"text/plain;charset=utf-8"}),t("txtName"))});
$("open-decoded").addEventListener("click",()=>{const target=getOpenableTarget(state.decoded);if(!target){notify("notLink");updateOpenButton();return}const opened=window.open(target,"_blank","noopener,noreferrer");if(!opened)notify("openBlocked")});
try{const previous=localStorage.getItem("kanba.scan")||"";if(previous){state.decoded=previous;$("decoded-text").value=previous;$("copy-decoded").disabled=false;$("download-text").disabled=false;updateOpenButton()}}catch{}
if(location.hash==="#read")showView("read");
})();