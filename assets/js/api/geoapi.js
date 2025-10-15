const GEODB_API_KEY = import.meta.env.VITE_GEODB_API_KEY;
const GEODB_API_HOST = import.meta.env.VITE_GEODB_API_HOST;
const GEODB_URL = "https://wft-geo-db.p.rapidapi.com/v1/geo";


export async function searchCities(query) {
  try {
    if (!query) return [];
    const url = `${GEODB_URL}/cities?namePrefix=${encodeURIComponent(query)}&limit=10&sort=-population`;

    const response = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": GEODB_API_KEY,
        "X-RapidAPI-Host": GEODB_API_HOST,
      },
    });

    if (!response.ok) {
      console.error(`❌ GeoDB Cities API Error: ${response.status}`);
      return [];
    }

    const data = await response.json();
    
    if (!data || !data.data) {
      return [];
    }
    
    return data.data.map((city) => ({
      id: city.id,
      name: city.name,
      country: city.country,
      countryCode: city.countryCode, // ✅ Importante para Ticketmaster
      region: city.region,
      latitude: city.latitude,
      longitude: city.longitude,
    }));
  } catch (error) {
    console.error("❌ Error fetching cities:", error);
    return [];
  }
}

/**
 * Busca países por nombre
 * @param {string} query - Nombre del país a buscar
 * @returns {Promise<Array>} Lista de países encontrados
 */
export async function searchCountries(query) {
  try {
    if (!query) return [];
    
    // ✅ Buscar países usando el endpoint correcto
    const url = `${GEODB_URL}/countries?namePrefix=${encodeURIComponent(query)}&limit=10`;

    const response = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": GEODB_API_KEY,
        "X-RapidAPI-Host": GEODB_API_HOST,
      },
    });

    if (!response.ok) {
      console.error(`❌ GeoDB Countries API Error: ${response.status}`);
      return [];
    }

    const data = await response.json();
    
    if (!data || !data.data) {
      return [];
    }
    
    return data.data.map((country) => ({
      code: country.code,
      name: country.name,
    }));
  } catch (error) {
    console.error("❌ Error fetching countries:", error);
    return [];
  }
}

/**
 * Obtiene todos los países (para selectores, etc.)
 * @returns {Promise<Array>} Lista de países
 */
export async function getCountries() {
  try {
    const url = `${GEODB_URL}/countries?limit=250`;
    const response = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": GEODB_API_KEY,
        "X-RapidAPI-Host": GEODB_API_HOST,
      },
    });

    if (!response.ok) throw new Error("GeoDB countries error");

    const data = await response.json();
    return data.data.map((country) => ({
      code: country.code,
      name: country.name,
    }));
  } catch (error) {
    console.error("❌ Error fetching countries:", error);
    return [];
  }
}