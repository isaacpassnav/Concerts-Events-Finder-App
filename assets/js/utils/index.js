import { setupNavbar } from './navbar.js';
import { getCurrentYear, formatDate } from './footer.js';

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar navbar dinámico
  setupNavbar();  

  const yearSpan = document.querySelector("#year");
  if (yearSpan) {
    yearSpan.textContent = getCurrentYear();
  }
  console.log("Today is:", formatDate(new Date()));
});
