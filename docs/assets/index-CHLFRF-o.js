(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function o(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=o(r);fetch(r.href,a)}})();function g(){const e=document.querySelector(".navbar-toggler"),t=document.querySelector(".navbar-collapse"),o=Array.from(document.querySelectorAll(".nav-link"));try{const n=window.location.pathname.split("/").pop(),r=n===""?"index.html":n;o.forEach(a=>{const s=(a.getAttribute("href")||"").split("/").pop()||"";s===r||s===""&&r==="index.html"?(a.classList.add("active"),a.setAttribute("aria-current","page")):(a.classList.remove("active"),a.removeAttribute("aria-current"))})}catch(n){console.debug("Navbar highlight: ",n)}if(e&&t){e.hasAttribute("aria-expanded")||e.setAttribute("aria-expanded","false"),t.hasAttribute("aria-hidden")||t.setAttribute("aria-hidden","true");const n=()=>{t.classList.add("show"),e.setAttribute("aria-expanded","true"),t.setAttribute("aria-hidden","false")},r=()=>{t.classList.remove("show"),e.setAttribute("aria-expanded","false"),t.setAttribute("aria-hidden","true")},a=()=>{t.classList.contains("show")?r():n()};e.addEventListener("click",i=>{i.stopPropagation(),a()}),o.forEach(i=>{i.addEventListener("click",()=>{t.classList.contains("show")&&r()})}),document.addEventListener("keydown",i=>{i.key==="Escape"&&t.classList.contains("show")&&(r(),e.focus())}),document.addEventListener("click",i=>{!t.contains(i.target)&&!e.contains(i.target)&&t.classList.contains("show")&&r()}),t.addEventListener("click",i=>{i.stopPropagation()})}}function h(e="#year"){const t=document.querySelector(e);t&&(t.textContent=new Date().getFullYear())}document.addEventListener("DOMContentLoaded",()=>{g(),h()});const v="80ee063da8msh53dea4179179035p19a69djsn10489b1a84af",b="wft-geo-db.p.rapidapi.com",y="https://wft-geo-db.p.rapidapi.com/v1/geo";async function L(e){try{if(!e)return[];const t=`${y}?namePrefix=${encodeURIComponent(e)}&limit=10&sort=-population`;return(await(await fetch(t,{headers:{"X-RapidAPI-Key":v,"X-RapidAPI-Host":b}})).json()).data.map(r=>({id:r.id,name:r.name,country:r.country,region:r.region,latitude:r.latitude,longitude:r.longitude}))}catch(t){return console.error("❌ Error fetching cities:",t),[]}}const w="Lixz0NNr65MVEZJSb0LbLyjL5OPKPAny",E="https://app.ticketmaster.com/discovery/v2/events.json";async function x(e="",t=""){try{const o=new URLSearchParams({apikey:w,size:20});e&&o.append("keyword",e);let n="",r="";if(t){const c=await L(t);if(c.length>0){const d=c[0];r=d.name,n=d.countryCode,console.log(`🌍 Ubicación detectada: ${r}, ${d.country} (${n})`)}else console.log(`🌍 No se encontró ciudad, buscando como país: ${t}`),n=t.toUpperCase().substring(0,2)}n&&o.append("countryCode",n),r&&o.append("city",r);const a=`${E}?${o.toString()}`;console.log("🎫 Ticketmaster URL =>",a);const i=await fetch(a);if(!i.ok)throw new Error(`Ticketmaster error: ${i.status}`);return((await i.json())._embedded?.events||[]).map(c=>({id:c.id,name:c.name,date:c.dates?.start?.localDate||"Unknown Date",time:c.dates?.start?.localTime||"Unknown Time",city:c._embedded?.venues?.[0]?.city?.name||"Unknown City",country:c._embedded?.venues?.[0]?.country?.name||"Unknown Country",venue:c._embedded?.venues?.[0]?.name||"Unknown Venue",image:c.images?.[0]?.url||"https://via.placeholder.com/400x200?text=No+Image",url:c.url}))}catch(o){return console.error("❌ Error fetching events from Ticketmaster API:",o),[]}}async function S(e,t,o){return!e&&!t?[]:await x(e,t)}const l="concertsFavorites";function u(){try{const e=localStorage.getItem(l);return e?JSON.parse(e):[]}catch(e){return console.error("❌ Error loading favorites:",e),[]}}function A(e){try{const t=u();return t.some(o=>o.id===e.id)?(console.warn("⚠️ Event already in favorites"),!1):(t.push({id:e.id,name:e.name,date:e.date,time:e.time||"N/A",city:e.city,country:e.country,venue:e.venue||"N/A",image:e.image,url:e.url,savedAt:new Date().toISOString()}),localStorage.setItem(l,JSON.stringify(t)),console.log("✅ Event added to favorites:",e.name),!0)}catch(t){return console.error("❌ Error adding favorite:",t),!1}}function T(e){try{let t=u();const o=t.length;return t=t.filter(n=>n.id!==e),t.length===o?(console.warn("⚠️ Event not found in favorites"),!1):(localStorage.setItem(l,JSON.stringify(t)),console.log("✅ Event removed from favorites"),!0)}catch(t){return console.error("❌ Error removing favorite:",t),!1}}function p(e){return u().some(o=>o.id===e)}function C(e,t){if(t.innerHTML="",!e||e.length===0){t.innerHTML=`
      <div class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-info-circle"></i> No events to display
        </div>
      </div>
    `;return}e.forEach(o=>{const n=document.createElement("div");n.classList.add("col-md-4","mb-4");const r=p(o.id),a=r?"bi-heart-fill":"bi-heart",i=r?"text-danger":"text-light";n.innerHTML=`
      <div class="card h-100 bg-dark text-light border-danger shadow position-relative">
        <button 
          class="btn btn-link position-absolute top-0 end-0 m-2 favorite-btn" 
          data-event-id="${o.id}"
          style="z-index: 10; background: rgba(0,0,0,0.6); border-radius: 50%; width: 40px; height: 40px; padding: 0;"
          title="${r?"Remove from favorites":"Add to favorites"}"
        >
          <i class="bi ${a} fs-5 ${i}"></i>
        </button>
        
        <img src="${o.image}" class="card-img-top" alt="${o.name}" style="height: 200px; object-fit: cover;" />
        
        <div class="card-body">
          <h5 class="card-title">${o.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt text-danger"></i> ${o.city}, ${o.country}<br/>
            <i class="bi bi-calendar-event text-danger"></i> ${o.date}
          </p>
        </div>
        
        <div class="card-footer bg-black border-danger text-center">
          <a href="${o.url}" target="_blank" class="btn btn-danger btn-sm">
            <i class="bi bi-ticket-perforated"></i> View Details
          </a>
        </div>
      </div>
    `,t.appendChild(n);const s=n.querySelector(".favorite-btn");s.addEventListener("click",f=>{f.preventDefault(),$(o,s)})})}function $(e,t){const o=t.querySelector("i");p(e.id)?T(e.id)&&(o.classList.remove("bi-heart-fill","text-danger"),o.classList.add("bi-heart","text-light"),t.title="Add to favorites",m("Removed from favorites","info")):A(e)&&(o.classList.remove("bi-heart","text-light"),o.classList.add("bi-heart-fill","text-danger"),t.title="Remove from favorites",m("Added to favorites!","success"))}function m(e,t="success"){const o=document.querySelector("#toastContainer")||I(),n=document.createElement("div");n.className=`toast align-items-center text-white bg-${t==="success"?"success":"info"} border-0`,n.setAttribute("role","alert"),n.innerHTML=`
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi bi-${t==="success"?"check-circle":"info-circle"}"></i> ${e}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `,o.appendChild(n),new bootstrap.Toast(n,{delay:2e3}).show(),n.addEventListener("hidden.bs.toast",()=>n.remove())}function I(){const e=document.createElement("div");return e.id="toastContainer",e.className="toast-container position-fixed bottom-0 end-0 p-3",e.style.zIndex="9999",document.body.appendChild(e),e}document.addEventListener("DOMContentLoaded",()=>{g(),k()});function k(){const e=document.querySelector("#searchForm"),t=document.querySelector("#locationInput"),o=document.querySelector("#keywordInput"),n=document.querySelector("#featuredEvents");if(!e||!n){console.error("❌ Missing form or results container in DOM.");return}e.addEventListener("submit",async r=>{r.preventDefault();const a=t.value.trim(),i=o.value.trim();if(!a&&!i){n.innerHTML=`
        <div class="alert alert-info text-center mt-4">
          <i class="bi bi-info-circle"></i> Please enter a city, country, or keyword to search.
        </div>
      `;return}n.innerHTML=`
      <div class="text-center text-light my-5">
        <div class="spinner-border text-danger" role="status"></div>
        <p class="mt-3">Searching events...</p>
      </div>
    `,console.log("🔍 Searching events..."),console.log("🌍 Location:",a||"none","| 🎵 Keyword:",i||"none");try{const s=await S(i,a);if(!s||!s.length){n.innerHTML=`
          <div class="alert alert-warning text-center mt-4">
            <i class="bi bi-exclamation-triangle"></i> No events found for your search.
          </div>
        `;return}console.log(`✅ ${s.length} events fetched successfully.`),C(s,n)}catch(s){console.error("❌ Error fetching events:",s),n.innerHTML=`
        <div class="alert alert-danger text-center mt-4">
          <i class="bi bi-bug"></i> Something went wrong. Please try again later.
        </div>
      `}})}
