// ✅ geoapi.js
const GEODB_API_KEY = import.meta.env.VITE_GEODB_API_KEY;
const GEODB_API_HOST = import.meta.env.VITE_GEODB_API_HOST;
const GEODB_URL = "https://wft-geo-db.p.rapidapi.com/v1/geo";

export async function searchCities(query) {
  try {
    if (!query) return [];
    const url = `${GEODB_URL}?namePrefix=${encodeURIComponent(query)}&limit=10&sort=-population`;

    const response = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": GEODB_API_KEY,
        "X-RapidAPI-Host": GEODB_API_HOST,
      },
    });

    const data = await response.json();
    return data.data.map((city) => ({
      id: city.id,
      name: city.name,
      country: city.country,
      region: city.region,
      latitude: city.latitude,
      longitude: city.longitude,
    }));
  } catch (error) {
    console.error("❌ Error fetching cities:", error);
    return [];
  }
}
export async function getCountries() {
  try {
    const url = `${GEODB_URL}/countries?limit=10`;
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
