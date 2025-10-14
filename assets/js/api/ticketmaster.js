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
      // Buscar ciudades que coincidan con la ubicación
      const matches = await searchCities(location);

      if (matches.length > 0) {
        const first = matches[0];
        
        // ✅ SIEMPRE usar ciudad + país para mejor precisión
        cityName = first.name;
        countryCode = first.countryCode;
        
        console.log(`🌍 Ubicación detectada: ${cityName}, ${first.country} (${countryCode})`);
      } else {
        // Si no encuentra ciudad, asumir que es un país
        // Ticketmaster acepta códigos ISO de 2 letras: PE, US, BR, etc.
        console.log(`🌍 No se encontró ciudad, buscando como país: ${location}`);
        countryCode = location.toUpperCase().substring(0, 2);
      }
    }

    // Construir parámetros finales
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
      time: event.dates?.start?.localTime || "Unknown Time", 
      city: event._embedded?.venues?.[0]?.city?.name || "Unknown City",
      country: event._embedded?.venues?.[0]?.country?.name || "Unknown Country",
      venue: event._embedded?.venues?.[0]?.name || "Unknown Venue", 
      image: event.images?.[0]?.url || "https://via.placeholder.com/400x200?text=No+Image",
      url: event.url,
    }));
  } catch (error) {
    console.error("❌ Error fetching events from Ticketmaster API:", error);
    return [];
  }
}