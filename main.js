/**
 * Main Application Entry Point
 * Initializes the Dashboard and sets up event listeners for widget management
 */

import Dashboard from "./js/Dashboard.js"
import ToDoWidget from "./js/ToDoWidget.js"
import QuoteWidget from "./js/QuoteWidget.js"
import WeatherWidget from "./js/WeatherWidget.js"
import NewsWidget from "./js/NewsWidget.js"

// Initialize the Dashboard
const dashboard = new Dashboard(document.getElementById("dashboard-container"))

// Widget configuration mapping
const widgetConfig = {
  todo: ToDoWidget,
  quote: QuoteWidget,
  weather: WeatherWidget,
  news: NewsWidget,
}

// Set up button event listeners
document.getElementById("add-todo-btn").addEventListener("click", () => {
  dashboard.addWidget("todo", {
    title: "My Tasks",
    defaultTasks: ["Learn OOP", "Build Dashboard", "Deploy to GitHub Pages"],
  })
})

document.getElementById("add-quote-btn").addEventListener("click", () => {
  dashboard.addWidget("quote", {
    title: "Daily Inspiration",
  })
})

document.getElementById("add-weather-btn").addEventListener("click", () => {
  dashboard.addWidget("weather", {
    title: "Weather",
    location: "New York, USA",
  })
})

document.getElementById("add-news-btn").addEventListener("click", () => {
  dashboard.addWidget("news", {
    title: "Tech News",
    category: "technology",
  })
})

// Optional: Add initial widgets on page load
window.addEventListener("load", () => {
  dashboard.addWidget("todo", {
    title: "My Tasks",
    defaultTasks: ["Learn OOP", "Build Dashboard", "Deploy to GitHub Pages"],
  })
  dashboard.addWidget("quote", {
    title: "Daily Inspiration",
  })
})
