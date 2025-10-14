import { addFavorite, removeFavorite, isFavorite } from "../utils/favoritesManager.js";

export function renderEvents(events, container) {
  container.innerHTML = "";

  if (!events || events.length === 0) {
    container.innerHTML = `
      <div class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-info-circle"></i> No events to display
        </div>
      </div>
    `;
    return;
  }
  events.forEach((event) => {
    const card = document.createElement("div");
    card.classList.add("col-md-4", "mb-4");

    const isInFavorites = isFavorite(event.id);
    const heartIcon = isInFavorites ? "bi-heart-fill" : "bi-heart";
    const heartColor = isInFavorites ? "text-danger" : "text-light";

    card.innerHTML = `
      <div class="card h-100 bg-dark text-light border-danger shadow position-relative">
        <button 
          class="btn btn-link position-absolute top-0 end-0 m-2 favorite-btn" 
          data-event-id="${event.id}"
          style="z-index: 10; background: rgba(0,0,0,0.6); border-radius: 50%; width: 40px; height: 40px; padding: 0;"
          title="${isInFavorites ? 'Remove from favorites' : 'Add to favorites'}"
        >
          <i class="bi ${heartIcon} fs-5 ${heartColor}"></i>
        </button>
        
        <img src="${event.image}" class="card-img-top" alt="${event.name}" style="height: 200px; object-fit: cover;" />
        
        <div class="card-body">
          <h5 class="card-title">${event.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt text-danger"></i> ${event.city}, ${event.country}<br/>
            <i class="bi bi-calendar-event text-danger"></i> ${event.date}
          </p>
        </div>
        
        <div class="card-footer bg-black border-danger text-center">
          <a href="${event.url}" target="_blank" class="btn btn-danger btn-sm">
            <i class="bi bi-ticket-perforated"></i> View Details
          </a>
        </div>
      </div>
    `;

    container.appendChild(card);

    // Event listener para el botón de favoritos
    const favoriteBtn = card.querySelector(".favorite-btn");
    favoriteBtn.addEventListener("click", (e) => {
      e.preventDefault();
      toggleFavorite(event, favoriteBtn);
    });
  });
}
function toggleFavorite(event, button) {
  const icon = button.querySelector("i");
  const isCurrentlyFavorite = isFavorite(event.id);

  if (isCurrentlyFavorite) {
    // Quitar de favoritos
    if (removeFavorite(event.id)) {
      icon.classList.remove("bi-heart-fill", "text-danger");
      icon.classList.add("bi-heart", "text-light");
      button.title = "Add to favorites";
      showToast("Removed from favorites", "info");
    }
  } else {
    // Agregar a favoritos
    if (addFavorite(event)) {
      icon.classList.remove("bi-heart", "text-light");
      icon.classList.add("bi-heart-fill", "text-danger");
      button.title = "Remove from favorites";
      showToast("Added to favorites!", "success");
    }
  }
}
function showToast(message, type = "success") {
  const toastContainer = document.querySelector("#toastContainer") || createToastContainer();
  
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-white bg-${type === "success" ? "success" : "info"} border-0`;
  toast.setAttribute("role", "alert");
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi bi-${type === "success" ? "check-circle" : "info-circle"}"></i> ${message}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;

  toastContainer.appendChild(toast);
  
  const bsToast = new bootstrap.Toast(toast, { delay: 2000 });
  bsToast.show();
  
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}
function createToastContainer() {
  const container = document.createElement("div");
  container.id = "toastContainer";
  container.className = "toast-container position-fixed bottom-0 end-0 p-3";
  container.style.zIndex = "9999";
  document.body.appendChild(container);
  return container;
}