const axios = require("axios");

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhMjAyM2NzZTk2MTJAaW1zZWMuYWMuaW4iLCJleHAiOjE3ODA5MDUxOTIsImlhdCI6MTc4MDkwNDI5MiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjU3NTJlZWMyLWU0YTgtNGZkNi04NmQ0LWQ4NDQ5YTlmMjYyNyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFuc2hpa2EgZ3VwdGEiLCJzdWIiOiJhMmFmNmI0ZC04ZDcwLTQ4MWYtODcyZS0zMzZjZWI1Yjg0M2QifSwiZW1haWwiOiJhMjAyM2NzZTk2MTJAaW1zZWMuYWMuaW4iLCJuYW1lIjoiYW5zaGlrYSBndXB0YSIsInJvbGxObyI6IjIzMDE0MzAxMDAwMzkiLCJhY2Nlc3NDb2RlIjoibnlYUU11IiwiY2xpZW50SUQiOiJhMmFmNmI0ZC04ZDcwLTQ4MWYtODcyZS0zMzZjZWI1Yjg0M2QiLCJjbGllbnRTZWNyZXQiOiJIeW1jaENKanBmRnRlVW5VIn0.GH9dMbPG3g4A7ocpquZcmgvNI-khR5e6Nk5r1L8afi8"
;

async function fetchNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`
        }
      }
    );

    return response.data.notifications;

  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}

module.exports = fetchNotifications;