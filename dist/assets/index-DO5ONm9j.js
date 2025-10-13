(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const n of t)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function a(t){const n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?n.credentials="include":t.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(t){if(t.ep)return;t.ep=!0;const n=a(t);fetch(t.href,n)}})();function u(){const o=document.querySelector(".navbar-toggler"),e=document.querySelector(".navbar-collapse"),a=Array.from(document.querySelectorAll(".nav-link"));try{const r=window.location.pathname.split("/").pop(),t=r===""?"index.html":r;a.forEach(n=>{const i=(n.getAttribute("href")||"").split("/").pop()||"";i===t||i===""&&t==="index.html"?(n.classList.add("active"),n.setAttribute("aria-current","page")):(n.classList.remove("active"),n.removeAttribute("aria-current"))})}catch(r){console.debug("Navbar highlight: ",r)}if(o&&e){o.hasAttribute("aria-expanded")||o.setAttribute("aria-expanded","false"),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true");const r=()=>{e.classList.add("show"),o.setAttribute("aria-expanded","true"),e.setAttribute("aria-hidden","false")},t=()=>{e.classList.remove("show"),o.setAttribute("aria-expanded","false"),e.setAttribute("aria-hidden","true")},n=()=>{e.classList.contains("show")?t():r()};o.addEventListener("click",s=>{s.stopPropagation(),n()}),a.forEach(s=>{s.addEventListener("click",()=>{e.classList.contains("show")&&t()})}),document.addEventListener("keydown",s=>{s.key==="Escape"&&e.classList.contains("show")&&(t(),o.focus())}),document.addEventListener("click",s=>{!e.contains(s.target)&&!o.contains(s.target)&&e.classList.contains("show")&&t()}),e.addEventListener("click",s=>{s.stopPropagation()})}}function m(o="#year"){const e=document.querySelector(o);e&&(e.textContent=new Date().getFullYear())}document.addEventListener("DOMContentLoaded",()=>{u(),m()});const p="80ee063da8msh53dea4179179035p19a69djsn10489b1a84af",h="wft-geo-db.p.rapidapi.com",g="https://wft-geo-db.p.rapidapi.com/v1/geo";async function y(o){try{if(!o)return[];const e=`${g}?namePrefix=${encodeURIComponent(o)}&limit=10&sort=-population`;return(await(await fetch(e,{headers:{"X-RapidAPI-Key":p,"X-RapidAPI-Host":h}})).json()).data.map(t=>({id:t.id,name:t.name,country:t.country,region:t.region,latitude:t.latitude,longitude:t.longitude}))}catch(e){return console.error("❌ Error fetching cities:",e),[]}}const b="Lixz0NNr65MVEZJSb0LbLyjL5OPKPAny",v="https://app.ticketmaster.com/discovery/v2/events.json";async function L(o="",e=""){try{const a=new URLSearchParams({apikey:b,size:20});o&&a.append("keyword",o);let r="",t="";if(e){const c=await y(e);if(c.length>0){const d=c[0],l=d.countryCode||"",f=d.name||"";e.toLowerCase()===d.country.toLowerCase()||(t=f),r=l}}r&&a.append("countryCode",r),t&&a.append("city",t);const n=`${v}?${a.toString()}`;console.log("🎫 Ticketmaster URL =>",n);const s=await fetch(n);if(!s.ok)throw new Error(`Ticketmaster error: ${s.status}`);return((await s.json())._embedded?.events||[]).map(c=>({id:c.id,name:c.name,date:c.dates?.start?.localDate||"Unknown Date",city:c._embedded?.venues?.[0]?.city?.name||"Unknown City",country:c._embedded?.venues?.[0]?.country?.name||"Unknown Country",image:c.images?.[0]?.url||"https://via.placeholder.com/400x200?text=No+Image",url:c.url}))}catch(a){return console.error("❌ Error fetching events from Ticketmaster API:",a),[]}}async function w(o,e,a){return!o&&!e?[]:await L(o,e)}function E(o,e){e.innerHTML="",o.forEach(a=>{const r=document.createElement("div");r.classList.add("col-md-4","mb-4"),r.innerHTML=`
      <div class="card h-100 bg-dark text-light border-danger shadow">
        <img src="${a.image}" class="card-img-top" alt="${a.name}" />
        <div class="card-body">
          <h5 class="card-title">${a.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt"></i> ${a.city}, ${a.country}<br/>
            <i class="bi bi-calendar-event"></i> ${a.date}
          </p>
        </div>
        <div class="card-footer bg-black border-danger text-center">
          <a href="${a.url}" target="_blank" class="btn btn-danger btn-sm">
            View Details
          </a>
        </div>
      </div>
    `,e.appendChild(r)})}document.addEventListener("DOMContentLoaded",()=>{u(),A()});function A(){const o=document.querySelector("#searchForm"),e=document.querySelector("#locationInput"),a=document.querySelector("#keywordInput"),r=document.querySelector("#featuredEvents");if(!o||!r){console.error("❌ Missing form or results container in DOM.");return}o.addEventListener("submit",async t=>{t.preventDefault();const n=e.value.trim(),s=a.value.trim();if(!n&&!s){r.innerHTML=`
        <div class="alert alert-info text-center mt-4">
          <i class="bi bi-info-circle"></i> Please enter a city, country, or keyword to search.
        </div>
      `;return}r.innerHTML=`
      <div class="text-center text-light my-5">
        <div class="spinner-border text-danger" role="status"></div>
        <p class="mt-3">Searching events...</p>
      </div>
    `,console.log("🔍 Searching events..."),console.log("🌍 Location:",n||"none","| 🎵 Keyword:",s||"none");try{const i=await w(s,n);if(!i||!i.length){r.innerHTML=`
          <div class="alert alert-warning text-center mt-4">
            <i class="bi bi-exclamation-triangle"></i> No events found for your search.
          </div>
        `;return}console.log(`✅ ${i.length} events fetched successfully.`),E(i,r)}catch(i){console.error("❌ Error fetching events:",i),r.innerHTML=`
        <div class="alert alert-danger text-center mt-4">
          <i class="bi bi-bug"></i> Something went wrong. Please try again later.
        </div>
      `}})}
