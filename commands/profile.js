const axios = require("axios");

const API = process.env.API_URL;

module.exports = async function profile(id) {
  try {
    const res = await axios.get(`${API}/api/profiles/${id}`);

    console.log("\n👤 PROFILE\n");
    console.log(JSON.stringify(res.data, null, 2));
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);
  }
};
