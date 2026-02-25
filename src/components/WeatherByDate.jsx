import { useState } from "react";

function WeatherByDate() {
  const [date, setDate] = useState("");
  const [data, setData] = useState([]);

  const fetchWeather = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/weather/date/${date}`
      );

      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h3>Weather By Date</h3>
      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <button onClick={fetchWeather}>Search</button>

      {data.map((item, index) => (
        <div key={index}>
          <p><b>Temperature:</b> {item.temperature}</p>
          <p><b>Humidity:</b> {item.humidity}</p>
          <p><b>Pressure:</b> {item.pressure}</p>
          <p><b>Condition:</b> {item.weatherCondition}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default WeatherByDate;