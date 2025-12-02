/**
 * Base UIComponent Class
 * Abstract base class for all dashboard widgets
 * Implements common functionality for rendering, destroying, and managing widgets
 */

export default class UIComponent {
  /**
   * Constructor for UIComponent
   * @param {Object} config - Configuration object containing title, id, and other options
   * @param {string} config.title - Title of the widget
   * @param {string} config.id - Unique identifier for the widget
   */
  constructor(config = {}) {
    this.id = config.id || this.generateId()
    this.title = config.title || "Widget"
    this.isMinimized = false
    this.element = null
    this.eventListeners = []
  }

  /**
   * Generate unique ID for the widget
   * @returns {string} Unique identifier
   */
  generateId() {
    return `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  /**
   * Render the widget and return its DOM element
   * Must be overridden by child classes
   * @returns {HTMLElement} The widget's DOM element
   */
  render() {
    const wrapper = document.createElement("div")
    wrapper.className = "widget"
    wrapper.id = this.id
    wrapper.innerHTML = `
      <div class="widget-header">
        <h2 class="widget-title">${this.title}</h2>
        <div class="widget-controls">
          <button class="widget-btn minimize-btn" data-action="minimize" title="Minimize">−</button>
          <button class="widget-btn close-btn" data-action="close" title="Close">✕</button>
        </div>
      </div>
      <div class="widget-content">
        <p>Base Widget - Override render() method</p>
      </div>
    `

    this.element = wrapper
    this.attachEventListeners()
    return wrapper
  }

  /**
   * Attach common event listeners to widget controls
   */
  attachEventListeners() {
    if (!this.element) return

    const minimizeBtn = this.element.querySelector(".minimize-btn")
    const closeBtn = this.element.querySelector(".close-btn")

    if (minimizeBtn) {
      const handler = (e) => this.minimize(e)
      minimizeBtn.addEventListener("click", handler)
      this.eventListeners.push({ element: minimizeBtn, event: "click", handler })
    }

    if (closeBtn) {
      const handler = (e) => this.close(e)
      closeBtn.addEventListener("click", handler)
      this.eventListeners.push({ element: closeBtn, event: "click", handler })
    }
  }

  /**
   * Minimize/expand the widget
   * @param {Event} event - The click event
   */
  minimize(event) {
    event.preventDefault()
    this.isMinimized = !this.isMinimized
    const content = this.element.querySelector(".widget-content")
    if (content) {
      content.style.display = this.isMinimized ? "none" : "block"
      const btn = this.element.querySelector(".minimize-btn")
      if (btn) {
        btn.textContent = this.isMinimized ? "+" : "−"
      }
    }
  }

  /**
   * Close/destroy the widget
   * @param {Event} event - The click event
   */
  close(event) {
    event.preventDefault()
    this.destroy()
  }

  /**
   * Destroy the widget and clean up resources
   * Removes all event listeners and DOM element
   */
  destroy() {
    // Remove all event listeners
    this.eventListeners.forEach(({ element, event, handler }) => {
      element.removeEventListener(event, handler)
    })
    this.eventListeners = []

    // Remove from DOM
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element)
    }
    this.element = null
  }

  /**
   * Get widget data for persistence (optional)
   * @returns {Object} Widget data
   */
  getData() {
    return {
      id: this.id,
      title: this.title,
      type: this.constructor.name,
    }
  }

  /**
   * Update widget title
   * @param {string} newTitle - New title for the widget
   */
  setTitle(newTitle) {
    this.title = newTitle
    if (this.element) {
      const titleElement = this.element.querySelector(".widget-title")
      if (titleElement) {
        titleElement.textContent = newTitle
      }
    }
  }
}
