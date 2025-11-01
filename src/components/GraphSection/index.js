import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import "./index.css";

const GraphSection = () => {
  const [graphData, setGraphData] = useState([]);

  useEffect(() => {
    Papa.parse("/data.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const processed = result.data
          .slice(0, 10)
          .map((d) => ({
            district: d.district_name,
            wage: parseFloat(d.Average_Wage_rate_per_day_per_person) || 0,
          }));
        setGraphData(processed);
      },
    });
  }, []);

  return (
    <div className="graph-section">
      <h2 className="graph-title">Average Wage by District</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={graphData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="district" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="wage" fill="#38bdf8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraphSection;
