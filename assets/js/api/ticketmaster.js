import { searchCities, searchCountries } from "./geoapi.js";

const TICKETMASTER_API_KEY = import.meta.env.VITE_TICKETMASTER_API_KEY;
const TICKETMASTER_URL = "https://app.ticketmaster.com/discovery/v2/events.json";

export async function searchEvents(keyword = "", location = "") {
  try {
    const params = new URLSearchParams({
      apikey: TICKETMASTER_API_KEY,
      size: 20,
      sort: "date,asc" //  fecha ascendente
    });

    if (keyword) params.append("keyword", keyword);

    let countryCode = "";
    let cityName = "";

    if (location) {
      console.log(`🔍 Buscando "${location}" como ciudad...`);
      const cities = await searchCities(location);

      if (cities.length > 0) {
        const city = cities[0];
        cityName = city.name;
        countryCode = city.countryCode;
        
        console.log(`✅ Ciudad encontrada: ${cityName}, ${city.country} (${countryCode})`);
      } else {
        console.log(`🔍 No es ciudad, buscando "${location}" como país...`);
        const countries = await searchCountries(location);

        if (countries.length > 0) {
          const country = countries[0];
          countryCode = country.code;
          
          console.log(`✅ País encontrado: ${country.name} (${countryCode})`);
        } else {
          console.warn(`⚠️ No se encontró "${location}" en GeoDB. Buscando eventos globalmente...`);
        }
      }
    }

    if (countryCode) params.append("countryCode", countryCode);
    if (cityName) params.append("city", cityName);

    const url = `${TICKETMASTER_URL}?${params.toString()}`;
    console.log("🎫 Ticketmaster URL =>", url);

    const response = await fetch(url);
    
    if (!response.ok) {
      console.error(`❌ Ticketmaster error: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    const events = data._embedded?.events || [];

    console.log(`✅ ${events.length} eventos encontrados`);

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