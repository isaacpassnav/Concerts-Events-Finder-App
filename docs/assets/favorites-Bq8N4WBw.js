import{s as n}from"./navbar-DAgMufFu.js";import{u as c,g as a,r as d}from"./favoritesManager-BcsDo96G.js";document.addEventListener("DOMContentLoaded",()=>{n(),l(),c()});function l(){const t=document.querySelector("#favoritesGrid"),i=document.querySelector("#emptyMessage");if(!t){console.error("❌ Favorites grid not found in DOM");return}const e=a();if(e.length===0){t.innerHTML="",i&&i.classList.remove("d-none");return}i&&i.classList.add("d-none"),m(e,t)}function m(t,i){i.innerHTML="",t.forEach(e=>{const s=document.createElement("div");s.classList.add("col-md-4","mb-4"),s.innerHTML=`
      <div class="card h-100 bg-dark text-light border-danger shadow">
        <img src="${e.image}" class="card-img-top" alt="${e.name}" style="height: 200px; object-fit: cover;" />
        
        <div class="card-body">
          <h5 class="card-title">${e.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt text-danger"></i> ${e.city}, ${e.country}<br/>
            <i class="bi bi-calendar-event text-danger"></i> ${e.date}
            ${e.time!=="N/A"?`<br/><i class="bi bi-clock text-danger"></i> ${e.time}`:""}
            ${e.venue!=="N/A"?`<br/><i class="bi bi-pin-map text-danger"></i> ${e.venue}`:""}
          </p>
        </div>
        
        <div class="card-footer bg-black border-danger d-flex justify-content-between">
          <a href="${e.url}" target="_blank" class="btn btn-danger btn-sm">
            <i class="bi bi-ticket-perforated"></i> View Details
          </a>
          <button class="btn btn-outline-danger btn-sm remove-favorite" data-event-id="${e.id}">
            <i class="bi bi-trash"></i> Remove
          </button>
        </div>
      </div>
    `,i.appendChild(s),s.querySelector(".remove-favorite").addEventListener("click",()=>{if(confirm(`Remove "${e.name}" from favorites?`)&&d(e.id)){if(s.remove(),a().length===0){const o=document.querySelector("#emptyMessage");o&&o.classList.remove("d-none")}b("Removed from favorites","info")}})})}function b(t,i="success"){const e=document.querySelector("#toastContainer")||u(),s=document.createElement("div");s.className=`toast align-items-center text-white bg-${i==="success"?"success":"info"} border-0`,s.setAttribute("role","alert"),s.innerHTML=`
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi bi-${i==="success"?"check-circle":"info-circle"}"></i> ${t}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `,e.appendChild(s),new bootstrap.Toast(s,{delay:2e3}).show(),s.addEventListener("hidden.bs.toast",()=>s.remove())}function u(){const t=document.createElement("div");return t.id="toastContainer",t.className="toast-container position-fixed bottom-0 end-0 p-3",t.style.zIndex="9999",document.body.appendChild(t),t}
