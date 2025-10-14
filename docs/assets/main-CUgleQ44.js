import{s as m}from"./navbar-DAgMufFu.js";import{i as f,r as b,a as p}from"./favoritesManager-VcsnAfJQ.js";function v(e="#year"){const n=document.querySelector(e);n&&(n.textContent=new Date().getFullYear())}document.addEventListener("DOMContentLoaded",()=>{m(),v()});const g="80ee063da8msh53dea4179179035p19a69djsn10489b1a84af",h="wft-geo-db.p.rapidapi.com",y="https://wft-geo-db.p.rapidapi.com/v1/geo";async function w(e){try{if(!e)return[];const n=`${y}?namePrefix=${encodeURIComponent(e)}&limit=10&sort=-population`;return(await(await fetch(n,{headers:{"X-RapidAPI-Key":g,"X-RapidAPI-Host":h}})).json()).data.map(r=>({id:r.id,name:r.name,country:r.country,region:r.region,latitude:r.latitude,longitude:r.longitude}))}catch(n){return console.error("❌ Error fetching cities:",n),[]}}const x="Lixz0NNr65MVEZJSb0LbLyjL5OPKPAny",L="https://app.ticketmaster.com/discovery/v2/events.json";async function E(e="",n=""){try{const t=new URLSearchParams({apikey:x,size:20});e&&t.append("keyword",e);let o="",r="";if(n){const a=await w(n);if(a.length>0){const d=a[0];r=d.name,o=d.countryCode,console.log(`🌍 Ubicación detectada: ${r}, ${d.country} (${o})`)}else console.log(`🌍 No se encontró ciudad, buscando como país: ${n}`),o=n.toUpperCase().substring(0,2)}o&&t.append("countryCode",o),r&&t.append("city",r);const c=`${L}?${t.toString()}`;console.log("🎫 Ticketmaster URL =>",c);const i=await fetch(c);if(!i.ok)throw new Error(`Ticketmaster error: ${i.status}`);return((await i.json())._embedded?.events||[]).map(a=>({id:a.id,name:a.name,date:a.dates?.start?.localDate||"Unknown Date",time:a.dates?.start?.localTime||"Unknown Time",city:a._embedded?.venues?.[0]?.city?.name||"Unknown City",country:a._embedded?.venues?.[0]?.country?.name||"Unknown Country",venue:a._embedded?.venues?.[0]?.name||"Unknown Venue",image:a.images?.[0]?.url||"https://via.placeholder.com/400x200?text=No+Image",url:a.url}))}catch(t){return console.error("❌ Error fetching events from Ticketmaster API:",t),[]}}async function T(e,n,t){return!e&&!n?[]:await E(e,n)}function C(e,n){if(n.innerHTML="",!e||e.length===0){n.innerHTML=`
      <div class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-info-circle"></i> No events to display
        </div>
      </div>
    `;return}e.forEach(t=>{const o=document.createElement("div");o.classList.add("col-md-4","mb-4");const r=f(t.id),c=r?"bi-heart-fill":"bi-heart",i=r?"text-danger":"text-light";o.innerHTML=`
      <div class="card h-100 bg-dark text-light border-danger shadow position-relative">
        <button 
          class="btn btn-link position-absolute top-0 end-0 m-2 favorite-btn" 
          data-event-id="${t.id}"
          style="z-index: 10; background: rgba(0,0,0,0.6); border-radius: 50%; width: 40px; height: 40px; padding: 0;"
          title="${r?"Remove from favorites":"Add to favorites"}"
        >
          <i class="bi ${c} fs-5 ${i}"></i>
        </button>
        
        <img src="${t.image}" class="card-img-top" alt="${t.name}" style="height: 200px; object-fit: cover;" />
        
        <div class="card-body">
          <h5 class="card-title">${t.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt text-danger"></i> ${t.city}, ${t.country}<br/>
            <i class="bi bi-calendar-event text-danger"></i> ${t.date}
          </p>
        </div>
        
        <div class="card-footer bg-black border-danger text-center">
          <a href="${t.url}" target="_blank" class="btn btn-danger btn-sm">
            <i class="bi bi-ticket-perforated"></i> View Details
          </a>
        </div>
      </div>
    `,n.appendChild(o);const s=o.querySelector(".favorite-btn");s.addEventListener("click",l=>{l.preventDefault(),$(t,s)})})}function $(e,n){const t=n.querySelector("i");f(e.id)?b(e.id)&&(t.classList.remove("bi-heart-fill","text-danger"),t.classList.add("bi-heart","text-light"),n.title="Add to favorites",u("Removed from favorites","info")):p(e)&&(t.classList.remove("bi-heart","text-light"),t.classList.add("bi-heart-fill","text-danger"),n.title="Remove from favorites",u("Added to favorites!","success"))}function u(e,n="success"){const t=document.querySelector("#toastContainer")||k(),o=document.createElement("div");o.className=`toast align-items-center text-white bg-${n==="success"?"success":"info"} border-0`,o.setAttribute("role","alert"),o.innerHTML=`
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi bi-${n==="success"?"check-circle":"info-circle"}"></i> ${e}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `,t.appendChild(o),new bootstrap.Toast(o,{delay:2e3}).show(),o.addEventListener("hidden.bs.toast",()=>o.remove())}function k(){const e=document.createElement("div");return e.id="toastContainer",e.className="toast-container position-fixed bottom-0 end-0 p-3",e.style.zIndex="9999",document.body.appendChild(e),e}document.addEventListener("DOMContentLoaded",()=>{m(),S()});function S(){const e=document.querySelector("#searchForm"),n=document.querySelector("#locationInput"),t=document.querySelector("#keywordInput"),o=document.querySelector("#featuredEvents");if(!e||!o){console.error("❌ Missing form or results container in DOM.");return}e.addEventListener("submit",async r=>{r.preventDefault();const c=n.value.trim(),i=t.value.trim();if(!c&&!i){o.innerHTML=`
        <div class="alert alert-info text-center mt-4">
          <i class="bi bi-info-circle"></i> Please enter a city, country, or keyword to search.
        </div>
      `;return}o.innerHTML=`
      <div class="text-center text-light my-5">
        <div class="spinner-border text-danger" role="status"></div>
        <p class="mt-3">Searching events...</p>
      </div>
    `,console.log("🔍 Searching events..."),console.log("🌍 Location:",c||"none","| 🎵 Keyword:",i||"none");try{const s=await T(i,c);if(!s||!s.length){o.innerHTML=`
          <div class="alert alert-warning text-center mt-4">
            <i class="bi bi-exclamation-triangle"></i> No events found for your search.
          </div>
        `;return}console.log(`✅ ${s.length} events fetched successfully.`),C(s,o)}catch(s){console.error("❌ Error fetching events:",s),o.innerHTML=`
        <div class="alert alert-danger text-center mt-4">
          <i class="bi bi-bug"></i> Something went wrong. Please try again later.
        </div>
      `}})}
