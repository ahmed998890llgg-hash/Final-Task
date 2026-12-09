// Interactive stylized globe: drag to rotate and select local destination pins.
(() => {
 const globe=document.getElementById("globe"); if(!globe)return;
 let dragging=false,startX=0,rotation=0;
 globe.addEventListener("pointerdown",e=>{if(e.target.classList.contains("globe-pin"))return;dragging=true;startX=e.clientX;globe.setPointerCapture(e.pointerId);globe.style.cursor="grabbing"});
 globe.addEventListener("pointermove",e=>{if(!dragging)return;rotation+=(e.clientX-startX)*.45;startX=e.clientX;globe.style.transform=`rotateY(${rotation}deg) rotateX(-7deg)`});
 const stop=()=>{dragging=false;globe.style.cursor="grab"};globe.addEventListener("pointerup",stop);globe.addEventListener("pointercancel",stop);
 document.getElementById("globeRotate").addEventListener("click",()=>{rotation+=35;globe.style.transform=`rotateY(${rotation}deg) rotateX(-7deg)`});
 document.getElementById("globeReset").addEventListener("click",()=>{rotation=0;globe.style.transform="rotateY(0) rotateX(0)"});
 document.querySelectorAll(".globe-pin").forEach(pin=>pin.addEventListener("click",()=>{const d=window.DESTINATIONS.find(x=>x.id===pin.dataset.destination);if(!d)return;document.querySelector("#globeSelected span").textContent=d.country.toUpperCase();document.querySelector("#globeSelected b").textContent=d.name+" — "+d.tag.toLowerCase();}));
})();