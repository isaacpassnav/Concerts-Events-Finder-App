const FAVORITES_KEY = "concertsFavorites";

export function getFavorites() {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("❌ Error loading favorites:", error);
    return [];
  }
}

export function addFavorite(event) {
  try {
    const favorites = getFavorites();
    
    if (favorites.some(fav => fav.id === event.id)) {
      console.warn("⚠️ Event already in favorites");
      return false;
    }

    favorites.push({
      id: event.id,
      name: event.name,
      date: event.date,
      time: event.time || "N/A",
      city: event.city,
      country: event.country,
      venue: event.venue || "N/A",
      image: event.image,
      url: event.url,
      savedAt: new Date().toISOString()
    });

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    console.log("✅ Event added to favorites:", event.name);
    return true;
  } catch (error) {
    console.error("❌ Error adding favorite:", error);
    return false;
  }
}

export function removeFavorite(eventId) {
  try {
    let favorites = getFavorites();
    const initialLength = favorites.length;
    
    favorites = favorites.filter(fav => fav.id !== eventId);
    
    if (favorites.length === initialLength) {
      console.warn("⚠️ Event not found in favorites");
      return false;
    }

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    console.log("✅ Event removed from favorites");
    return true;
  } catch (error) {
    console.error("❌ Error removing favorite:", error);
    return false;
  }
}
export function isFavorite(eventId) {
  const favorites = getFavorites();
  return favorites.some(fav => fav.id === eventId);
}
export function clearFavorites() {
  try {
    localStorage.removeItem(FAVORITES_KEY);
    console.log("✅ All favorites cleared");
    return true;
  } catch (error) {
    console.error("❌ Error clearing favorites:", error);
    return false;
  }
}

export function getFavoritesCount() {
  return getFavorites().length;
}