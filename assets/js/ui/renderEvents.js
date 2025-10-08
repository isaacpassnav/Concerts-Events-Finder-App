export function renderEvents(events, container) {
  container.innerHTML = "";

  events.forEach((event) => {
    const card = document.createElement("div");
    card.classList.add("col-md-4", "mb-4");

    card.innerHTML = `
      <div class="card h-100 bg-dark text-light border-danger shadow">
        <img src="${event.image}" class="card-img-top" alt="${event.name}" />
        <div class="card-body">
          <h5 class="card-title">${event.name}</h5>
          <p class="card-text">
            <i class="bi bi-geo-alt"></i> ${event.city}, ${event.country}<br/>
            <i class="bi bi-calendar-event"></i> ${event.date}
          </p>
        </div>
        <div class="card-footer bg-black border-danger text-center">
          <a href="${event.url}" target="_blank" class="btn btn-danger btn-sm">
            View Details
          </a>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}
