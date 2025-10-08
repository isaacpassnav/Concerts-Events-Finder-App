
const GEODB_KEY = import.meta.env.VITE_GEODB_API_KEY;
const GEODB_HOST = import.meta.env.VITE_GEODB_API_HOST;
const TM_KEY = import.meta.env.VITE_TICKETMASTER_API_KEY;

document.addEventListener("DOMContentLoaded", async () => {
  console.log("🧪 Testing APIs...");

  await testGeoDB();
  await testTicketmaster();
});

async function testGeoDB() {
  console.log("🌍 Testing GeoDB Cities API...");

  const url = `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix=Lima&limit=5`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": GEODB_KEY,
        "X-RapidAPI-Host": GEODB_HOST,
      },
    });

    const data = await res.json();
    if (data.data && data.data.length > 0) {
      console.log(`✅ GeoDB OK - Found ${data.data.length} cities:`, data.data.map(c => c.name));
    } else {
      console.warn("⚠️ GeoDB responded but no cities found:", data);
    }
  } catch (err) {
    console.error("❌ GeoDB API error:", err);
  }
}

async function testTicketmaster() {
  console.log("🎫 Testing Ticketmaster API...");

  const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${TM_KEY}&keyword=music&city=New York&size=5`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data._embedded && data._embedded.events) {
      console.log(`✅ Ticketmaster OK - Found ${data._embedded.events.length} events.`);
      console.log("Some events:", data._embedded.events.map(e => e.name));
    } else {
      console.warn("⚠️ Ticketmaster responded but no events found:", data);
    }
  } catch (err) {
    console.error("❌ Ticketmaster API error:", err);
  }
}
