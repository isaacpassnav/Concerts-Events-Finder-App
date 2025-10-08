import { searchCities, getCountries } from "./geoapi.js";
import { searchEvents } from "./ticketmaster.js";

export async function findEvents(keyword, city, country) {
  if (!keyword && !city && !country) return [];
  return await searchEvents(keyword, city, country);
}

export async function findCities(query) {
  if (!query) return [];
  return await searchCities(query);
}

export async function findCountries() {
  return await getCountries();
}
