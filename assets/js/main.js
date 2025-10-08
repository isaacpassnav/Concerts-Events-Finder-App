import { setupNavbar } from "./utils/index.js";
import { findEvents } from "./api/indexApi.js";
import { renderEvents, renderCountrySelector } from "./ui/indexUi.js";

document.addEventListener("DOMContentLoaded", () => {
  setupNavbar();
  initSearch();
});

function initSearch() {
  const form = document.querySelector("#searchForm");
  const locationInput = document.querySelector("#locationInput");
  const keywordInput = document.querySelector("#keywordInput");
  const resultsContainer = document.querySelector("#featuredEvents");

  if (!form || !resultsContainer) {
    console.error("❌ Missing form or results container in DOM.");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const location = locationInput.value.trim();
    const keyword = keywordInput.value.trim();

    if (!location && !keyword) {
      resultsContainer.innerHTML = `
        <div class="alert alert-info text-center mt-4">
          <i class="bi bi-info-circle"></i> Please enter a city, country, or keyword to search.
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = `
      <div class="text-center text-light my-5">
        <div class="spinner-border text-danger" role="status"></div>
        <p class="mt-3">Searching events...</p>
      </div>
    `;

    console.log("🔍 Searching events...");
    console.log("🌍 Location:", location || "none", "| 🎵 Keyword:", keyword || "none");

    try {
      const events = await findEvents(keyword, location);

      if (!events || !events.length) {
        resultsContainer.innerHTML = `
          <div class="alert alert-warning text-center mt-4">
            <i class="bi bi-exclamation-triangle"></i> No events found for your search.
          </div>
        `;
        return;
      }

      console.log(`✅ ${events.length} events fetched successfully.`);
      renderEvents(events, resultsContainer);
    } catch (err) {
      console.error("❌ Error fetching events:", err);
      resultsContainer.innerHTML = `
        <div class="alert alert-danger text-center mt-4">
          <i class="bi bi-bug"></i> Something went wrong. Please try again later.
        </div>
      `;
    }
  });
}
