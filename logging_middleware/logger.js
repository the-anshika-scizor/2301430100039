const axios = require("axios");

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhMjAyM2NzZTk2MTJAaW1zZWMuYWMuaW4iLCJleHAiOjE3ODA5MDE4MTUsImlhdCI6MTc4MDkwMDkxNSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjkwYmJmNmJiLTJiM2ItNGEzNi1iM2Q0LTQ2Mzg5MTdjMDg1NiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFuc2hpa2EgZ3VwdGEiLCJzdWIiOiJhMmFmNmI0ZC04ZDcwLTQ4MWYtODcyZS0zMzZjZWI1Yjg0M2QifSwiZW1haWwiOiJhMjAyM2NzZTk2MTJAaW1zZWMuYWMuaW4iLCJuYW1lIjoiYW5zaGlrYSBndXB0YSIsInJvbGxObyI6IjIzMDE0MzAxMDAwMzkiLCJhY2Nlc3NDb2RlIjoibnlYUU11IiwiY2xpZW50SUQiOiJhMmFmNmI0ZC04ZDcwLTQ4MWYtODcyZS0zMzZjZWI1Yjg0M2QiLCJjbGllbnRTZWNyZXQiOiJIeW1jaENKanBmRnRlVW5VIn0.W6AIoJ7Ulsgy1dN40_ywR0J-Tjtrxbr1YvxHjN46V3g";

async function Log(stack, level, packageName, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Log Created Successfully");
    console.log(response.data);

  } catch (error) {
    console.error(
      "Logging Failed:",
      error.response?.data || error.message
    );
  }
}

module.exports = Log;