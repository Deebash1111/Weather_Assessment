import { useState } from "react";

function TemperatureStats() {
  const [year, setYear] = useState("");
  const [stats, setStats] = useState([]);

  const fetchStats = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/weather/stats/${year}`
      );

      const result = await response.json();
      setStats(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h3>Temperature Stats By Year</h3>
      <input
        type="number"
        placeholder="Enter Year"
        onChange={(e) => setYear(e.target.value)}
      />
      <button onClick={fetchStats}>Get Stats</button>

      {stats.map((month, index) => (
        <div key={index}>
          <p><b>Month:</b> {month._id}</p>
          <p><b>Max:</b> {month.maxTemp}</p>
          <p><b>Min:</b> {month.minTemp}</p>
          <p><b>Average:</b> {month.avgTemp?.toFixed(2)}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default TemperatureStats;