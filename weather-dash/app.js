const API_KEY = 'YOUR_API_KEY'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherDisplay = document.getElementById('weather-display');
const errorMessage = document.getElementById('error-message');

const locationEl = document.getElementById('location');
const tempEl = document.getElementById('temperature');
const descEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind-speed');

searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

function handleSearch() {
    const cityName = cityInput.value.trim();
    if (cityName) {
        getWeatherData(cityName);
    }
}

async function getWeatherData(city) {
    hideError();
    try {
        const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API Key. Double check your app.js config.');
            } else {
                throw new Error(`Server error: ${response.status}`);
            }
        }
        
        const data = await response.json();
        renderWeather(data);
        
    } catch (error) {
        console.error("Fetch Error:", error);
        showError(error.message || "Failed to connect to the weather service.");
    }
}

function renderWeather(data) {
    const { name, sys: { country }, main: { temp, humidity }, wind: { speed }, weather } = data;
    const weatherDescription = weather[0].description;

    locationEl.textContent = `${name}, ${country}`;
    tempEl.textContent = `${Math.round(temp)}°C`;
    descEl.textContent = weatherDescription.charAt(0).toUpperCase() + weatherDescription.slice(1);
    humidityEl.textContent = `${humidity}%`;
    windEl.textContent = `${speed} m/s`;

    weatherDisplay.classList.remove('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}