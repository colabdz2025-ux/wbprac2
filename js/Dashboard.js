/**
 * Dashboard Class
 * Manages the collection of widgets and coordinates their lifecycle
 * Responsible for adding, removing, and rendering widgets on the page
 */

import ToDoWidget from "./ToDoWidget.js"
import QuoteWidget from "./QuoteWidget.js"
import WeatherWidget from "./WeatherWidget.js"
import NewsWidget from "./NewsWidget.js"

export default class Dashboard {
  /**
   * Constructor for Dashboard
   * @param {HTMLElement} containerElement - The DOM element to render widgets into
   */
  constructor(containerElement) {
    this.container = containerElement
    this.widgets = []
    this.widgetTypes = {
      todo: ToDoWidget,
      quote: QuoteWidget,
      weather: WeatherWidget,
      news: NewsWidget,
    }
  }

  /**
   * Add a widget to the dashboard
   * @param {string} widgetType - Type of widget to add ('todo', 'quote', 'weather', 'news')
   * @param {Object} config - Configuration object for the widget
   * @returns {UIComponent} The newly created widget instance
   */
  addWidget(widgetType, config = {}) {
    const WidgetClass = this.widgetTypes[widgetType]

    if (!WidgetClass) {
      console.error(`[Dashboard] Unknown widget type: ${widgetType}`)
      return null
    }

    // Create widget instance
    const widget = new WidgetClass(config)

    // Add to collection
    this.widgets.push(widget)

    // Render to DOM
    const element = widget.render()
    this.container.appendChild(element)

    console.log(`[Dashboard] Added ${widgetType} widget with ID: ${widget.id}`)

    return widget
  }

  /**
   * Remove a widget from the dashboard
   * @param {string} widgetId - ID of the widget to remove
   * @returns {boolean} Whether removal was successful
   */
  removeWidget(widgetId) {
    const index = this.widgets.findIndex((w) => w.id === widgetId)

    if (index === -1) {
      console.warn(`[Dashboard] Widget with ID ${widgetId} not found`)
      return false
    }

    // Get the widget and destroy it
    const widget = this.widgets[index]
    widget.destroy()

    // Remove from collection
    this.widgets.splice(index, 1)

    console.log(`[Dashboard] Removed widget with ID: ${widgetId}`)

    return true
  }

  /**
   * Get all widgets
   * @returns {Array} Array of widget instances
   */
  getWidgets() {
    return [...this.widgets]
  }

  /**
   * Get widget by ID
   * @param {string} widgetId - ID of the widget
   * @returns {UIComponent|null} The widget instance or null
   */
  getWidgetById(widgetId) {
    return this.widgets.find((w) => w.id === widgetId) || null
  }

  /**
   * Get widget count
   * @returns {number} Total number of widgets
   */
  getWidgetCount() {
    return this.widgets.length
  }

  /**
   * Clear all widgets
   */
  clearAllWidgets() {
    this.widgets.forEach((widget) => widget.destroy())
    this.widgets = []
    console.log("[Dashboard] All widgets cleared")
  }

  /**
   * Get dashboard data for persistence
   * @returns {Object} Dashboard state data
   */
  getData() {
    return {
      widgetCount: this.widgets.length,
      widgets: this.widgets.map((w) => w.getData()),
    }
  }
}
