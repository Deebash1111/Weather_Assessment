import { useState } from "react";

function WeatherByMonth() {
  const [month, setMonth] = useState("");
  const [data, setData] = useState([]);

  const fetchWeather = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/weather/month/${month}`
      );

      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h3>Weather By Month (1-12)</h3>
      <input
        type="number"
        placeholder="Enter Month"
        onChange={(e) => setMonth(e.target.value)}
      />
      <button onClick={fetchWeather}>Search</button>

      {data.slice(0, 10).map((item, index) => (
        <div key={index}>
          <p><b>Date:</b> {new Date(item.date).toLocaleDateString()}</p>
          <p><b>Temp:</b> {item.temperature}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default WeatherByMonth;