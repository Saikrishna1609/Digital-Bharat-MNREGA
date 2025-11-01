import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MySQL connection
const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Krish@1609",
  database: "mgnrega_dashboard",
});

// ✅ Official MGNREGA API (active as of 2025)
const API_URL = "https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722";
const API_KEY = "579b464db66ec23bdd000001aaf352596ce14edb423d7cf6fe913ff5";

// ✅ Fetch Telangana-specific MGNREGA data
app.get("/api/fetch-data", async (req, res) => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        "api-key": API_KEY,
        format: "json",
        limit: 1000,
        filters: JSON.stringify({
          state_code: "36",
          fin_year: "2024-2025",
        }),
      },
    });

    const data = response.data;

    if (!data.records || data.records.length === 0) {
      return res.status(500).json({ error: "No Telangana records found" });
    }

    // ✅ Clear existing Telangana data
    await db.execute("DELETE FROM district_data WHERE state_name = 'TELANGANA'");

    // ✅ Insert new Telangana data
    for (const rec of data.records) {
      await db.execute(
        `INSERT INTO district_data 
        (district_name, state_name, total_persondays, households_worked, total_expenditure)
         VALUES (?, ?, ?, ?, ?)`,
        [
          rec.district_name || "Unknown",
          rec.state_name || "TELANGANA",
          rec.Persondays_of_Central_Liability_so_far || 0,
          rec.Total_Households_Worked || 0,
          rec.Total_Exp || 0,
        ]
      );
    }

    res.json({ message: `✅ Synced ${data.records.length} Telangana records successfully!` });
  } catch (err) {
    console.error("❌ Error fetching from API:", err.response?.data || err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Route to send Telangana data to React frontend
app.get("/api/districts", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM district_data WHERE state_name = 'TELANGANA'");
    res.json(rows);
  } catch (error) {
    console.error("Error fetching from DB:", error);
    res.status(500).json({ error: "Database fetch failed" });
  }
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));




