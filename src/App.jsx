import "./App.css";
import Upload from "./components/Upload";
import WeatherByDate from "./components/WeatherByDate";
import WeatherByMonth from "./components/WeatherByMonth";
import TemperatureStats from "./components/TemperatureStats";

function App() {
  return (
    <div className="container">
      <h1>DELHI WEATHER DASHBOARD</h1>
      <Upload />
      <WeatherByDate />
      <WeatherByMonth />
      <TemperatureStats />
    </div>
  );
}

export default App;