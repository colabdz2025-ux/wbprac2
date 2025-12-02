/**
 * WeatherWidget Class
 * A widget that fetches and displays weather data from OpenWeatherMap API
 * Inherits from UIComponent
 */

import UIComponent from "./UIComponent.js"

export default class WeatherWidget extends UIComponent {
  constructor(config = {}) {
    super(config)
    this.location = config.location || "New York, USA"
    this.weatherData = null
    this.loading = true
    this.error = null

    // API Configuration
    // Using Open-Meteo API (free, no key required)
    this.fetchWeatherData()
  }

  /**
   * Fetch weather data from API with timeout
   * Using Open-Meteo API (free, no key required)
   */
  async fetchWeatherData() {
    try {
      this.loading = true
      this.error = null

      if (this.element) {
        const contentDiv = this.element.querySelector(".widget-content")
        if (contentDiv) {
          contentDiv.innerHTML = '<p class="loading">Loading weather data...</p>'
        }
      }

      // Get coordinates for the location (simplified)
      const coords = this.getCoordinates(this.location)

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 8000) // 8 second timeout

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit`,
        { signal: controller.signal },
      )

      clearTimeout(timeoutId)

      if (!response.ok) throw new Error("Failed to fetch weather")

      const data = await response.json()
      this.weatherData = data.current
      this.loading = false
      this.refreshContent()
    } catch (err) {
      this.error = err.name === "AbortError" ? "Request timeout" : err.message
      this.loading = false
      this.refreshContent()
      console.error("[WeatherWidget] Error fetching weather:", err)
    }
  }

  refreshContent() {
    if (!this.element) return

    const contentDiv = this.element.querySelector(".widget-content")
    if (!contentDiv) return

    let content = ""

    if (this.loading) {
      content = '<p class="loading">Loading weather data...</p>'
    } else if (this.error) {
      content = `<p class="error">Error: ${this.error}</p>`
    } else if (this.weatherData) {
      const description = this.getWeatherDescription(this.weatherData.weather_code)
      content = `
        <div class="weather-info">
          <p class="weather-description">${description}</p>
          <p class="weather-temp">${Math.round(this.weatherData.temperature_2m)}°F</p>
          <div class="weather-details">
            <span>💨 Wind: ${Math.round(this.weatherData.wind_speed_10m)} mph</span>
            <span>💧 Humidity: ${this.weatherData.relative_humidity_2m}%</span>
          </div>
          <p class="weather-location">${this.location}</p>
        </div>
        <button class="btn btn-secondary refresh-weather-btn">Refresh</button>
      `

      setTimeout(() => this.attachRefreshListener(), 0)
    }

    contentDiv.innerHTML = content
  }

  attachRefreshListener() {
    if (!this.element) return

    const refreshBtn = this.element.querySelector(".refresh-weather-btn")
    if (refreshBtn) {
      // Удаляем старые слушатели
      refreshBtn.onclick = null
      // Добавляем новый
      refreshBtn.addEventListener("click", () => this.fetchWeatherData())
    }
  }

  /**
   * Get coordinates for a location (hardcoded for demo)
   * @param {string} location - Location name
   * @returns {Object} Latitude and longitude
   */
  getCoordinates(location) {
    const locations = {
      "new york, usa": { lat: 40.7128, lon: -74.006 },
      "london, uk": { lat: 51.5074, lon: -0.1278 },
      "tokyo, japan": { lat: 35.6762, lon: 139.6503 },
      "paris, france": { lat: 48.8566, lon: 2.3522 },
      "sydney, australia": { lat: -33.8688, lon: 151.2093 },
    }

    return locations[location.toLowerCase()] || { lat: 40.7128, lon: -74.006 }
  }

  /**
   * Get weather description from weather code
   * @param {number} code - Weather code
   * @returns {string} Weather description
   */
  getWeatherDescription(code) {
    const descriptions = {
      0: "☀️ Clear",
      1: "🌤️ Partly Cloudy",
      2: "☁️ Cloudy",
      3: "☁️ Overcast",
      45: "🌫️ Foggy",
      48: "🌫️ Foggy",
      51: "🌧️ Light Drizzle",
      53: "🌧️ Drizzle",
      55: "🌧️ Heavy Drizzle",
      61: "🌧️ Light Rain",
      63: "🌧️ Rain",
      65: "🌧️ Heavy Rain",
      71: "❄️ Light Snow",
      73: "❄️ Snow",
      75: "❄️ Heavy Snow",
      80: "🌧️ Light Showers",
      81: "🌧️ Showers",
      82: "🌧️ Heavy Showers",
      95: "⛈️ Thunderstorm",
    }

    return descriptions[code] || "🌡️ Unknown"
  }

  /**
   * Render the WeatherWidget
   * @returns {HTMLElement} The widget's DOM element
   */
  render() {
    const wrapper = document.createElement("div")
    wrapper.className = "widget weather-widget"
    wrapper.id = this.id

    let content = ""

    if (this.loading) {
      content = '<p class="loading">Loading weather data...</p>'
    } else if (this.error) {
      content = `<p class="error">Error: ${this.error}</p>`
    } else if (this.weatherData) {
      const description = this.getWeatherDescription(this.weatherData.weather_code)
      content = `
        <div class="weather-info">
          <p class="weather-description">${description}</p>
          <p class="weather-temp">${Math.round(this.weatherData.temperature_2m)}°F</p>
          <div class="weather-details">
            <span>💨 Wind: ${Math.round(this.weatherData.wind_speed_10m)} mph</span>
            <span>💧 Humidity: ${this.weatherData.relative_humidity_2m}%</span>
          </div>
          <p class="weather-location">${this.location}</p>
        </div>
        <button class="btn btn-secondary refresh-weather-btn">Refresh</button>
      `
    }

    wrapper.innerHTML = `
      <div class="widget-header">
        <h2 class="widget-title">${this.title}</h2>
        <div class="widget-controls">
          <button class="widget-btn minimize-btn" title="Minimize">−</button>
          <button class="widget-btn close-btn" title="Close">✕</button>
        </div>
      </div>
      <div class="widget-content">
        ${content}
      </div>
    `

    this.element = wrapper
    this.attachEventListeners()
    return wrapper
  }

  /**
   * Attach event listeners specific to WeatherWidget
   */
  attachEventListeners() {
    super.attachEventListeners()

    this.attachRefreshListener()
  }

  /**
   * Get widget data
   * @returns {Object} Widget data
   */
  getData() {
    return {
      ...super.getData(),
      location: this.location,
      weatherData: this.weatherData,
    }
  }
}
