import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState([]);
  const apiKey = "51b236d8f8f941bcdc9714ce9a8ce4e2";
  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim() === "") {
      alert("Please enter a city name!");
      return;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        if (res.cod === "404") {
          alert("City not found!");
          return;
        }

        let { main, sys, name } = res;
        let data = {
          name,
          country: sys.country,
          temp: main.temp,
        };

        setWeatherData((prev) => [...prev, data]);
        setCity("");
      })
      .catch((err) => console.error("Error fetching weather:", err));
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div>
        {weatherData.map((item, index) => (
          <div key={index}>
            <p>City: {item.name}</p>
            <p>Temperature: {item.temp} °C</p>
            <p>Country: {item.country}</p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Weather;
