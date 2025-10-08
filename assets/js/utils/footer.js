export function updateFooterYear(selector = "#year") {
  const yearSpan = document.querySelector(selector);
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
}
