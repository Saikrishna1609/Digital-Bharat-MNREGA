// src/components/DataSection/index.js
import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import "./index.css";

const DataSection = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Papa.parse("/data.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        setData(result.data);
        setLoading(false);
      },
      error: (err) => {
        setError(err.message);
        setLoading(false);
      },
    });
  }, []);

  if (loading) return <p>Loading data...</p>;
  if (error) return <p>Error loading CSV: {error}</p>;

  return (
    <div className="data-section">
      <h2 className="section-title">MGNREGA Data (CSV Source)</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>District</th>
            <th>Average Wage</th>
            <th>Employment Days</th>
            <th>Total Expenditure</th>
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 10).map((item, index) => (
            <tr key={index}>
              <td>{item.district_name || "N/A"}</td>
              <td>{item.Average_Wage_rate_per_day_per_person || "N/A"}</td>
              <td>
                {item.Average_days_of_employment_provided_per_Household || "N/A"}
              </td>
              <td>{item.Total_Exp || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataSection;
