// ============================================
// WEATHER-CAST: Modern Async Data Integration
// Sprint 03 - Complete Implementation
// ============================================

// Configuration
const API_KEY = 'a6a48d1f4fbd4e66afb64026262706'; // Replace with your WeatherAPI key

const API_BASE_URL = 'https://api.weatherapi.com/v1/current.json';

// DOM Elements
const weatherContent = document.getElementById('weatherContent');
const loadingState = document.getElementById('loadingState');
const errorAlert = document.getElementById('errorMessage');
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

// Weather Data Elements
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const weatherIcon = document.getElementById('weatherIcon');
const humidity = document.getElementById('humidity');
const feelsLike = document.getElementById('feelsLike');
const windSpeed = document.getElementById('windSpeed');
const visibility = document.getElementById('visibility');
const uvIndex = document.getElementById('uvIndex');
const pressure = document.getElementById('pressure');

// ============================================
// MAIN FETCH FUNCTION - ASYNC/AWAIT
// ============================================

async function fetchWeather(city = 'London') {
    try {
        // Validate API Key
        if (API_KEY === 'YOUR_API_KEY_HERE') {
            throw new Error('⚠️ API Key not configured! Get one from weatherapi.com');
        }

        // Show loading, hide content
        loadingState.classList.remove('hidden');
        weatherContent.classList.add('hidden');
        errorAlert.style.display = 'none';
        errorAlert.textContent = '';

        // Construct API URL
        const url = `${API_BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;

        console.log(`📡 Fetching weather for: ${city}`);
        
        // Make async fetch request
        const response = await fetch(url);

        // Handle HTTP errors
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`❌ City "${city}" not found. Please check spelling.`);
            } else if (response.status === 401) {
                throw new Error('❌ Invalid API Key. Please check configuration.');
            } else {
                throw new Error(`❌ API Error: ${response.status}`);
            }
        }

        // Parse JSON response
        const data = await response.json();
        console.log('✅ Weather data received:', data);

        // Update UI with data
        updateWeatherDisplay(data);

        // Show content, hide loading
        loadingState.classList.add('hidden');
        weatherContent.classList.remove('hidden');

    } catch (error) {
        console.error('❌ Error:', error.message);
        showError(error.message);
    }
}

// ============================================
// UPDATE UI WITH WEATHER DATA
// ============================================

function updateWeatherDisplay(data) {
    try {
        const location = data.location;
        const current = data.current;

        // Update text content
        cityName.textContent = `${location.name}, ${location.country}`;
        temperature.textContent = `${Math.round(current.temp_c)}°`;
        condition.textContent = current.condition.text;
        humidity.textContent = `${current.humidity}%`;
        feelsLike.textContent = `${Math.round(current.feelslike_c)}°`;
        windSpeed.textContent = `${Math.round(current.wind_kph)} km/h`;
        visibility.textContent = `${Math.round(current.vis_km)} km`;
        uvIndex.textContent = current.uv || '--';
        pressure.textContent = `${current.pressure_mb} mb`;

        // Update weather icon
        weatherIcon.src = `https:${current.condition.icon}`;
        weatherIcon.alt = current.condition.text;

        // Apply dynamic theme
        applyTheme(current.condition.text, current.is_day);

        console.log('✅ UI Updated Successfully');
    } catch (error) {
        console.error('❌ Display Error:', error);
        showError('Failed to display weather data');
    }
}

// ============================================
// DYNAMIC THEME SYSTEM
// ============================================

function applyTheme(condition, isDay) {
    // Reset all themes
    document.body.classList.remove(
        'theme-sunny',
        'theme-rainy',
        'theme-cloudy',
        'theme-clear',
        'theme-snow'
    );

    const conditionLower = condition.toLowerCase();

    // Apply theme based on condition
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
        document.body.classList.add('theme-rainy');
    } else if (conditionLower.includes('snow') || conditionLower.includes('sleet')) {
        document.body.classList.add('theme-snow');
    } else if (conditionLower.includes('cloud') || conditionLower.includes('overcast')) {
        document.body.classList.add('theme-cloudy');
    } else if (conditionLower.includes('clear') || conditionLower.includes('sunny') || conditionLower.includes('fine')) {
        document.body.classList.add('theme-sunny');
    } else {
        document.body.classList.add('theme-clear');
    }

    console.log(`🎨 Theme Applied: ${condition}`);
}

// ============================================
// ERROR HANDLING
// ============================================

function showError(message) {
    loadingState.classList.add('hidden');
    weatherContent.classList.add('hidden');
    errorAlert.textContent = message;
    errorAlert.style.display = 'block';
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

function handleSearch() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('Please enter a city name');
        return;
    }

    fetchWeather(city);
    cityInput.value = '';
}

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Weather-Cast Application Started');
    fetchWeather('London');
});
