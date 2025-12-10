// https://api.weatherapi.com/v1/current.json?key=8d17416dde3e4bdc8b6104910251012&q=Hasilpur&aqi=yes  
let cityInput = document.getElementById("city-input");
let searchBtn = document.getElementById("search-btn");
let loader = document.getElementById("loader")
// weather app real functionality

const fetchWeather = async (city) =>{
  try {

// Loader dikhao
    document.getElementById("loader").style.display = "block";
    document.getElementById("weather-card").style.display = "none";
    document.getElementById("error-msg").style.display = "none";

 const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=8d17416dde3e4bdc8b6104910251012&q=${city}&aqi=yes`)

 if (!response.ok) {
      throw new Error("City not found");
    }
    let data = await response.json()
     
   document.getElementById("city-name").textContent = data.location.name;
    document.getElementById("temp").textContent = Math.round(data.current.temp_c) + "°C";
    document.getElementById("description").textContent = data.current.condition.text;
    document.getElementById("humidity").textContent = data.current.humidity + "%";
    document.getElementById("wind").textContent = data.current.wind_kph + " km/h";
    document.getElementById("weather-icon").src = "https:" + data.current.condition.icon;

 
    document.getElementById("weather-card").style.display = "block";

    return data
    
  } catch (error) {
    document.getElementById("error-msg").textContent = "City not found!";
    document.getElementById("error-msg").style.display = "block";
    document.getElementById("weather-card").style.display = "none";
  }
  finally {
    document.getElementById("loader").style.display = "none";
}
}

// digital clock started
let currentDate = document.getElementById("current-date");
let liveTime = document.getElementById("live-time");

let updateDateTime = () => {
  let date = new Date();

  let options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  let options2 = {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  };
  let formattedDate = date.toLocaleDateString("en-US", options);

  let formattedTime = date.toLocaleTimeString("en-US", options2);

 currentDate.textContent = formattedDate
liveTime.textContent = formattedTime
};
     let intervalID = setInterval(updateDateTime, 1000); 
  // digital clock ended


let searchCity =async () => {
  let input = cityInput.value.trim();

  if (input === "") {
    alert("Please enter your city name");
    return;
  }
  await fetchWeather(input)
  console.log("Searching for:", input);
  cityInput.value = "";
};
searchBtn.addEventListener("click", searchCity);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchCity();
  }
});

