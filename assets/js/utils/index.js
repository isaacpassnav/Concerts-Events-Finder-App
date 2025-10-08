import { setupNavbar } from './navbar.js';
import { updateFooterYear } from './footer.js';

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar navbar dinámico
  setupNavbar();  
  updateFooterYear();

});

export { setupNavbar, updateFooterYear };
