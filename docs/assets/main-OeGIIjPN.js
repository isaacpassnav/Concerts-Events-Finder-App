import{s as f}from"./navbar-DAgMufFu.js";import{u as v,i as b,r as y,a as w}from"./favoritesManager-BcsDo96G.js";document.addEventListener("DOMContentLoaded",()=>{f(),v()});const g="80ee063da8msh53dea4179179035p19a69djsn10489b1a84af",h="wft-geo-db.p.rapidapi.com",p="https://wft-geo-db.p.rapidapi.com/v1/geo";async function $(o){try{if(!o)return[];const n=`${p}/cities?namePrefix=${encodeURIComponent(o)}&limit=10&sort=-population`,e=await fetch(n,{headers:{"X-RapidAPI-Key":g,"X-RapidAPI-Host":h}});if(!e.ok)return console.error(`❌ GeoDB Cities API Error: ${e.status}`),[];const t=await e.json();return!t||!t.data?[]:t.data.map(r=>({id:r.id,name:r.name,country:r.country,countryCode:r.countryCode,region:r.region,latitude:r.latitude,longitude:r.longitude}))}catch(n){return console.error("❌ Error fetching cities:",n),[]}}async function x(o){try{if(!o)return[];const n=`${p}/countries?namePrefix=${encodeURIComponent(o)}&limit=10`,e=await fetch(n,{headers:{"X-RapidAPI-Key":g,"X-RapidAPI-Host":h}});if(!e.ok)return console.error(`❌ GeoDB Countries API Error: ${e.status}`),[];const t=await e.json();return!t||!t.data?[]:t.data.map(r=>({code:r.code,name:r.name}))}catch(n){return console.error("❌ Error fetching countries:",n),[]}}const C="QhWmGqMzHFJO6GjaNuyP4Q6ZYQUXWiGB",E="https://app.ticketmaster.com/discovery/v2/events.json";async function T(o="",n=""){try{const e=new URLSearchParams({apikey:C,size:20,sort:"date,asc"});o&&e.append("keyword",o);let t="",r="";if(n){console.log(`🔍 Buscando "${n}" como ciudad...`);const a=await $(n);if(a.length>0){const d=a[0];r=d.name,t=d.countryCode,console.log(`✅ Ciudad encontrada: ${r}, ${d.country} (${t})`)}else{console.log(`🔍 No es ciudad, buscando "${n}" como país...`);const d=await x(n);if(d.length>0){const u=d[0];t=u.code,console.log(`✅ País encontrado: ${u.name} (${t})`)}else console.warn(`⚠️ No se encontró "${n}" en GeoDB. Buscando eventos globalmente...`)}}t&&e.append("countryCode",t),r&&e.append("city",r);const c=`${E}?${e.toString()}`;console.log("🎫 Ticketmaster URL =>",c);const s=await fetch(c);if(!s.ok)return console.error(`❌ Ticketmaster error: ${s.status} ${s.statusText}`),[];const l=(await s.json())._embedded?.events||[];return console.log(`✅ ${l.length} eventos encontrados`),l.map(a=>({id:a.id,name:a.name,date:a.dates?.start?.localDate||"Unknown Date",time:a.dates?.start?.localTime||"Unknown Time",city:a._embedded?.venues?.[0]?.city?.name||"Unknown City",country:a._embedded?.venues?.[0]?.country?.name||"Unknown Country",venue:a._embedded?.venues?.[0]?.name||"Unknown Venue",image:a.images?.[0]?.url||"https://via.placeholder.com/400x200?text=No+Image",url:a.url}))}catch(e){return console.error("❌ Error fetching events from Ticketmaster API:",e),[]}}async function L(o,n,e){return!o&&!n?[]:await T(o,n)}function k(o,n){if(n.innerHTML="",!o||o.length===0){n.innerHTML=`
      <div class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-info-circle"></i> No events to display
        </div>
      </div>
    `;return}o.forEach(e=>{const t=document.createElement("div");t.classList.add("col-md-4","mb-4");const r=b(e.id),c=r?"bi-heart-fill":"bi-heart",s=r?"text-danger":"text-light";t.innerHTML=`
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
    `,n.appendChild(t);const i=t.querySelector(".favorite-btn");i.addEventListener("click",l=>{l.preventDefault(),I(e,i)})})}function I(o,n){const e=n.querySelector("i");b(o.id)?y(o.id)&&(e.classList.remove("bi-heart-fill","text-danger"),e.classList.add("bi-heart","text-light"),n.title="Add to favorites",m("Removed from favorites","info")):w(o)&&(e.classList.remove("bi-heart","text-light"),e.classList.add("bi-heart-fill","text-danger"),n.title="Remove from favorites",m("Added to favorites!","success"))}function m(o,n="success"){const e=document.querySelector("#toastContainer")||P(),t=document.createElement("div");t.className=`toast align-items-center text-white bg-${n==="success"?"success":"info"} border-0`,t.setAttribute("role","alert"),t.innerHTML=`
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi bi-${n==="success"?"check-circle":"info-circle"}"></i> ${o}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `,e.appendChild(t),new bootstrap.Toast(t,{delay:2e3}).show(),t.addEventListener("hidden.bs.toast",()=>t.remove())}function P(){const o=document.createElement("div");return o.id="toastContainer",o.className="toast-container position-fixed bottom-0 end-0 p-3",o.style.zIndex="9999",document.body.appendChild(o),o}document.addEventListener("DOMContentLoaded",()=>{f(),A()});function A(){const o=document.querySelector("#searchForm"),n=document.querySelector("#locationInput"),e=document.querySelector("#keywordInput"),t=document.querySelector("#featuredEvents");if(!o||!t){console.error("❌ Missing form or results container in DOM.");return}o.addEventListener("submit",async r=>{r.preventDefault();const c=n.value.trim(),s=e.value.trim();if(!c&&!s){t.innerHTML=`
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
