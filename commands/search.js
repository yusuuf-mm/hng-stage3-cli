const axios = require("axios");

const API = process.env.API_URL;

module.exports = async function search(query) {
  try {
    const res = await axios.get(
      `${API}/api/profiles/search?q=${encodeURIComponent(query)}`
    );

    console.log("\n🔎 SEARCH RESULTS\n");
    console.log(JSON.stringify(res.data, null, 2));
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);
  }
};
