// My OpenWeather API Key - Free tier!
const apiKey = "10bf61168127be31c3ab5343f6503367"; 

let submitBtn = document.getElementById("searchBtn");
let cityInput = document.getElementById("searchCity");

// Wait for the page to load
window.onload = function() {
    getWeather("London"); // default city 
};

// When you click the search button
submitBtn.addEventListener("click", function() {
    let cityName = cityInput.value;
    if (cityName !== "") {
        getWeather(cityName);
    } else {
        alert("Please enter a city name!");
    }
});

// Also search when pressing Enter key
cityInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        let cityName = cityInput.value;
        if (cityName !== "") {
            getWeather(cityName);
        }
    }
});

async function getWeather(city) {
    // Show loading text, hide main content boxes
    document.getElementById("loading-msg").style.display = "block";
    document.getElementById("weather-box").classList.add("hide");
    document.getElementById("error-msg").style.display = "none";
    
    try {
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        let response = await fetch(url);
        let data = await response.json();
        
        // console.log(data); // uncomment to see all the data!
        
        if (response.ok) {
            // Update the UI with real data
            document.getElementById("city-title").innerText = data.name;
            document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
            document.getElementById("desc").innerText = data.weather[0].description;
            document.getElementById("humidity").innerText = data.main.humidity + "%";
            
            // convert wind speed from m/s to km/h just for practice
            let windKm = (data.wind.speed * 3.6).toFixed(1);
            document.getElementById("wind").innerText = windKm + " km/h";
            
            // Getting the beautiful icon from API
            // using the @4x parameter makes the icon much higher quality!
            let iconCode = data.weather[0].icon;
            document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
            
            // Setup simple date
            let currentDate = new Date();
            let options = { weekday: 'short', month: 'short', day: 'numeric' };
            document.getElementById("date-time").innerText = currentDate.toLocaleDateString('en-US', options);

            // Hide loading, show info
            document.getElementById("loading-msg").style.display = "none";
            document.getElementById("weather-box").classList.remove("hide");
            
            // clear the input box
            cityInput.value = "";
            
        } else if (response.status === 401) {
            // Unauthorized error (usually bad or missing API key)
            document.getElementById("loading-msg").style.display = "none";
            document.getElementById("error-msg").innerText = "API Key Error: Have you added yours? (New keys take an hour to activate)";
            document.getElementById("error-msg").style.display = "block";
        } else {
            // City not found or other errors
            document.getElementById("loading-msg").style.display = "none";
            document.getElementById("error-msg").innerText = "Oops! City not found.";
            document.getElementById("error-msg").style.display = "block";
        }
        
    } catch (error) {
        console.log("Error fetching data:", error);
        document.getElementById("loading-msg").style.display = "none";
        document.getElementById("error-msg").innerText = "Something went wrong!";
        document.getElementById("error-msg").style.display = "block";
    }
}
