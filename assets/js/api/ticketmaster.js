import { searchCities } from "./geoapi.js"; 

const TICKETMASTER_API_KEY = import.meta.env.VITE_TICKETMASTER_API_KEY;
const TICKETMASTER_URL = "https://app.ticketmaster.com/discovery/v2/events.json";

/**
 * Busca eventos según palabra clave y ubicación (país o ciudad).
 * @param {string} keyword
 * @param {string} location
 * @returns {Promise<Array>}
 */
export async function searchEvents(keyword = "", location = "") {
  try {
    const params = new URLSearchParams({
      apikey: TICKETMASTER_API_KEY,
      size: 20,
    });

    if (keyword) params.append("keyword", keyword);

    let countryCode = "";
    let cityName = "";

    if (location) {
      // Primero, intentamos detectar si es país o ciudad usando GeoDB
      const matches = await searchCities(location);

      if (matches.length > 0) {
        const first = matches[0];
        const country = first.countryCode || ""; // GeoDB tiene un campo de país
        const city = first.name || "";

        // Si el texto coincide con un país, usamos countryCode
        if (location.toLowerCase() === first.country.toLowerCase()) {
          countryCode = country;
        } else {
          cityName = city;
          countryCode = country;
        }
      }
    }

    // Construimos los parámetros finales
    if (countryCode) params.append("countryCode", countryCode);
    if (cityName) params.append("city", cityName);

    const url = `${TICKETMASTER_URL}?${params.toString()}`;
    console.log("🎫 Ticketmaster URL =>", url);

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Ticketmaster error: ${response.status}`);

    const data = await response.json();
    const events = data._embedded?.events || [];

    return events.map((event) => ({
      id: event.id,
      name: event.name,
      date: event.dates?.start?.localDate || "Unknown Date",
      city: event._embedded?.venues?.[0]?.city?.name || "Unknown City",
      country: event._embedded?.venues?.[0]?.country?.name || "Unknown Country",
      image: event.images?.[0]?.url || "https://via.placeholder.com/400x200?text=No+Image",
      url: event.url,
    }));
  } catch (error) {
    console.error("❌ Error fetching events from Ticketmaster API:", error);
    return [];
  }
}
