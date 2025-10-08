import { findCities } from "../api/indexApi.js";

export async function renderCountrySelector() {
  const input = document.querySelector("#locationInput");
  if (!input) {
    console.warn("⚠️ Location input not found in DOM.");
    return;
  }

  const suggestionBox = document.createElement("ul");
  suggestionBox.classList.add("list-group", "position-absolute", "w-50", "mt-1", "zindex-tooltip");
  suggestionBox.style.display = "none";
  input.parentNode.appendChild(suggestionBox);

  input.addEventListener("input", async (e) => {
    const query = e.target.value.trim();
    if (query.length < 2) {
      suggestionBox.style.display = "none";
      return;
    }

    const cities = await findCities(query);

    suggestionBox.innerHTML = "";
    if (!cities.length) {
      suggestionBox.style.display = "none";
      return;
    }

    cities.forEach((city) => {
      const li = document.createElement("li");
      li.classList.add("list-group-item", "list-group-item-action", "bg-dark", "text-light");
      li.textContent = `${city.name}, ${city.country}`;
      li.addEventListener("click", () => {
        input.value = `${city.name}, ${city.country}`;
        suggestionBox.style.display = "none";
      });
      suggestionBox.appendChild(li);
    });

    suggestionBox.style.display = "block";
  });
  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !suggestionBox.contains(e.target)) {
      suggestionBox.style.display = "none";
    }
  });
}
