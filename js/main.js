(() => {
 const path=window.location.pathname.split("/").pop()||"index.html";
 document.querySelectorAll(".navigation a[data-page]").forEach(a=>{if(a.dataset.page===path)a.setAttribute("aria-current","page")});
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".navigation");
 const year=document.getElementById("current-year");if(year)year.textContent=String(new Date().getFullYear());
 const legalYear=document.getElementById("year");if(legalYear)legalYear.textContent=String(new Date().getFullYear());
 if(toggle&&nav){const close=()=>{nav.classList.remove("active");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Menü öffnen")};
 toggle.addEventListener("click",e=>{e.stopPropagation();const open=!nav.classList.contains("active");nav.classList.toggle("active",open);toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Menü schließen":"Menü öffnen")});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
 document.addEventListener("click",e=>{if(nav.classList.contains("active")&&!nav.contains(e.target)&&!toggle.contains(e.target))close()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")close()})}
 const button=document.querySelector("[data-load-spotify]");if(button)button.addEventListener("click",()=>{const box=button.closest("[data-spotify]");if(!box)return;const frame=document.createElement("iframe");frame.title="SKALDENZORN auf Spotify";frame.src="https://open.spotify.com/embed/artist/2ElXeR2WkrgJ9wFMGlV0Yc?utm_source=generator&theme=0";frame.width="100%";frame.height="352";frame.loading="lazy";frame.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";frame.setAttribute("allowfullscreen","");box.replaceChildren(frame)},{once:true});
})();