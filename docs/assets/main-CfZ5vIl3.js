import{s as f}from"./navbar-DAgMufFu.js";import{i as b,r as v,a as y}from"./favoritesManager-VcsnAfJQ.js";function w(n="#year"){const o=document.querySelector(n);o&&(o.textContent=new Date().getFullYear())}document.addEventListener("DOMContentLoaded",()=>{f(),w()});const g="80ee063da8msh53dea4179179035p19a69djsn10489b1a84af",p="wft-geo-db.p.rapidapi.com",h="https://wft-geo-db.p.rapidapi.com/v1/geo";async function $(n){try{if(!n)return[];const o=`${h}/cities?namePrefix=${encodeURIComponent(n)}&limit=10&sort=-population`,e=await fetch(o,{headers:{"X-RapidAPI-Key":g,"X-RapidAPI-Host":p}});if(!e.ok)return console.error(`❌ GeoDB Cities API Error: ${e.status}`),[];const t=await e.json();return!t||!t.data?[]:t.data.map(r=>({id:r.id,name:r.name,country:r.country,countryCode:r.countryCode,region:r.region,latitude:r.latitude,longitude:r.longitude}))}catch(o){return console.error("❌ Error fetching cities:",o),[]}}async function x(n){try{if(!n)return[];const o=`${h}/countries?namePrefix=${encodeURIComponent(n)}&limit=10`,e=await fetch(o,{headers:{"X-RapidAPI-Key":g,"X-RapidAPI-Host":p}});if(!e.ok)return console.error(`❌ GeoDB Countries API Error: ${e.status}`),[];const t=await e.json();return!t||!t.data?[]:t.data.map(r=>({code:r.code,name:r.name}))}catch(o){return console.error("❌ Error fetching countries:",o),[]}}const C="QhWmGqMzHFJO6GjaNuyP4Q6ZYQUXWiGB",E="https://app.ticketmaster.com/discovery/v2/events.json";async function T(n="",o=""){try{const e=new URLSearchParams({apikey:C,size:20,sort:"date,asc"});n&&e.append("keyword",n);let t="",r="";if(o){console.log(`🔍 Buscando "${o}" como ciudad...`);const a=await $(o);if(a.length>0){const d=a[0];r=d.name,t=d.countryCode,console.log(`✅ Ciudad encontrada: ${r}, ${d.country} (${t})`)}else{console.log(`🔍 No es ciudad, buscando "${o}" como país...`);const d=await x(o);if(d.length>0){const u=d[0];t=u.code,console.log(`✅ País encontrado: ${u.name} (${t})`)}else console.warn(`⚠️ No se encontró "${o}" en GeoDB. Buscando eventos globalmente...`)}}t&&e.append("countryCode",t),r&&e.append("city",r);const c=`${E}?${e.toString()}`;console.log("🎫 Ticketmaster URL =>",c);const s=await fetch(c);if(!s.ok)return console.error(`❌ Ticketmaster error: ${s.status} ${s.statusText}`),[];const l=(await s.json())._embedded?.events||[];return console.log(`✅ ${l.length} eventos encontrados`),l.map(a=>({id:a.id,name:a.name,date:a.dates?.start?.localDate||"Unknown Date",time:a.dates?.start?.localTime||"Unknown Time",city:a._embedded?.venues?.[0]?.city?.name||"Unknown City",country:a._embedded?.venues?.[0]?.country?.name||"Unknown Country",venue:a._embedded?.venues?.[0]?.name||"Unknown Venue",image:a.images?.[0]?.url||"https://via.placeholder.com/400x200?text=No+Image",url:a.url}))}catch(e){return console.error("❌ Error fetching events from Ticketmaster API:",e),[]}}async function L(n,o,e){return!n&&!o?[]:await T(n,o)}function k(n,o){if(o.innerHTML="",!n||n.length===0){o.innerHTML=`
      <div class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-info-circle"></i> No events to display
        </div>
      </div>
    `;return}n.forEach(e=>{const t=document.createElement("div");t.classList.add("col-md-4","mb-4");const r=b(e.id),c=r?"bi-heart-fill":"bi-heart",s=r?"text-danger":"text-light";t.innerHTML=`
      <div class="card h-100 bg-dark text-light border-danger shadow position-relative">
        <button 
          class="btn btn-link position-absolute top-0 end-0 m-2 favorite-btn" 
          data-event-id="${e.id}"
          style="z-index: 10; background: rgba(0,0,0,0.6); border-radius: 50%; width: 40px; height: 40px; padding: 0;"
          title="${r?"Remove from favorites":"Add to favorites"}"
        >
          <i class="bi ${c} fs-5 ${s}"></i>
        </button>
        
        <img src="${e.image}" class="card-img-top" alt="${e.name}" style="height: 200px; object-fit: cover;" />
        
        <div class="card-body">
          <h5 class="card-title">${e.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt text-danger"></i> ${e.city}, ${e.country}<br/>
            <i class="bi bi-calendar-event text-danger"></i> ${e.date}
          </p>
        </div>
        
        <div class="card-footer bg-black border-danger text-center">
          <a href="${e.url}" target="_blank" class="btn btn-danger btn-sm">
            <i class="bi bi-ticket-perforated"></i> View Details
          </a>
        </div>
      </div>
    `,o.appendChild(t);const i=t.querySelector(".favorite-btn");i.addEventListener("click",l=>{l.preventDefault(),I(e,i)})})}function I(n,o){const e=o.querySelector("i");b(n.id)?v(n.id)&&(e.classList.remove("bi-heart-fill","text-danger"),e.classList.add("bi-heart","text-light"),o.title="Add to favorites",m("Removed from favorites","info")):y(n)&&(e.classList.remove("bi-heart","text-light"),e.classList.add("bi-heart-fill","text-danger"),o.title="Remove from favorites",m("Added to favorites!","success"))}function m(n,o="success"){const e=document.querySelector("#toastContainer")||S(),t=document.createElement("div");t.className=`toast align-items-center text-white bg-${o==="success"?"success":"info"} border-0`,t.setAttribute("role","alert"),t.innerHTML=`
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi bi-${o==="success"?"check-circle":"info-circle"}"></i> ${n}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `,e.appendChild(t),new bootstrap.Toast(t,{delay:2e3}).show(),t.addEventListener("hidden.bs.toast",()=>t.remove())}function S(){const n=document.createElement("div");return n.id="toastContainer",n.className="toast-container position-fixed bottom-0 end-0 p-3",n.style.zIndex="9999",document.body.appendChild(n),n}document.addEventListener("DOMContentLoaded",()=>{f(),P()});function P(){const n=document.querySelector("#searchForm"),o=document.querySelector("#locationInput"),e=document.querySelector("#keywordInput"),t=document.querySelector("#featuredEvents");if(!n||!t){console.error("❌ Missing form or results container in DOM.");return}n.addEventListener("submit",async r=>{r.preventDefault();const c=o.value.trim(),s=e.value.trim();if(!c&&!s){t.innerHTML=`
        <div class="alert alert-info text-center mt-4">
          <i class="bi bi-info-circle"></i> Please enter a city, country, or keyword to search.
        </div>
      `;return}t.innerHTML=`
      <div class="text-center text-light my-5">
        <div class="spinner-border text-danger" role="status"></div>
        <p class="mt-3">Searching events...</p>
      </div>
    `,console.log("🔍 Searching events..."),console.log("🌍 Location:",c||"none","| 🎵 Keyword:",s||"none");try{const i=await L(s,c);if(!i||!i.length){t.innerHTML=`
          <div class="alert alert-warning text-center mt-4">
            <i class="bi bi-exclamation-triangle"></i> No events found for your search.
          </div>
        `;return}console.log(`✅ ${i.length} events fetched successfully.`),k(i,t)}catch(i){console.error("❌ Error fetching events:",i),t.innerHTML=`
        <div class="alert alert-danger text-center mt-4">
          <i class="bi bi-bug"></i> Something went wrong. Please try again later.
        </div>
      `}})}
