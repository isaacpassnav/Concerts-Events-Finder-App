import { setupNavbar } from "../utils/navbar.js";
import { getFavorites, removeFavorite } from "../utils/favoritesManager.js";
import { updateFooterYear } from "../utils/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  setupNavbar();
  loadFavorites();
  updateFooterYear();
});

function loadFavorites() {
  const favoritesGrid = document.querySelector("#favoritesGrid");
  const emptyMessage = document.querySelector("#emptyMessage");

  if (!favoritesGrid) {
    console.error("❌ Favorites grid not found in DOM");
    return;
  }

  const favorites = getFavorites();

  if (favorites.length === 0) {
    favoritesGrid.innerHTML = "";
    if (emptyMessage) {
      emptyMessage.classList.remove("d-none");
    }
    return;
  }

  if (emptyMessage) {
    emptyMessage.classList.add("d-none");
  }

  renderFavorites(favorites, favoritesGrid);
}
function renderFavorites(favorites, container) {
  container.innerHTML = "";

  favorites.forEach((event) => {
    const card = document.createElement("div");
    card.classList.add("col-md-4", "mb-4");

    card.innerHTML = `
      <div class="card h-100 bg-dark text-light border-danger shadow">
        <img src="${event.image}" class="card-img-top" alt="${event.name}" style="height: 200px; object-fit: cover;" />
        
        <div class="card-body">
          <h5 class="card-title">${event.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt text-danger"></i> ${event.city}, ${event.country}<br/>
            <i class="bi bi-calendar-event text-danger"></i> ${event.date}
            ${event.time !== "N/A" ? `<br/><i class="bi bi-clock text-danger"></i> ${event.time}` : ""}
            ${event.venue !== "N/A" ? `<br/><i class="bi bi-pin-map text-danger"></i> ${event.venue}` : ""}
          </p>
        </div>
        
        <div class="card-footer bg-black border-danger d-flex justify-content-between">
          <a href="${event.url}" target="_blank" class="btn btn-danger btn-sm">
            <i class="bi bi-ticket-perforated"></i> View Details
          </a>
          <button class="btn btn-outline-danger btn-sm remove-favorite" data-event-id="${event.id}">
            <i class="bi bi-trash"></i> Remove
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);

    // Event listener para el botón de eliminar
    const removeBtn = card.querySelector(".remove-favorite");
    removeBtn.addEventListener("click", () => {
      if (confirm(`Remove "${event.name}" from favorites?`)) {
        if (removeFavorite(event.id)) {
          card.remove();
          
          // Verificar si ya no hay favoritos
          const remaining = getFavorites();
          if (remaining.length === 0) {
            const emptyMessage = document.querySelector("#emptyMessage");
            if (emptyMessage) {
              emptyMessage.classList.remove("d-none");
            }
          }
          
          showToast("Removed from favorites", "info");
        }
      }
    });
  });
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