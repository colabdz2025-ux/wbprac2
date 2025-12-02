/**
 * QuoteWidget Class
 * A widget that displays inspirational quotes with a refresh button
 * Inherits from UIComponent
 */

import UIComponent from "./UIComponent.js"

export default class QuoteWidget extends UIComponent {
  constructor(config = {}) {
    super(config)
    this.currentQuoteIndex = 0

    // Quotes database
    this.quotes = [
      { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
      { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
      { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
      { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
      { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
      { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
      { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
      { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
      { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
      {
        text: "The best time to plant a tree was 20 years ago. The second best time is now.",
        author: "Chinese Proverb",
      },
    ]

    this.currentQuote = this.getRandomQuote()
  }

  /**
   * Get a random quote
   * @returns {Object} Quote object with text and author
   */
  getRandomQuote() {
    return this.quotes[Math.floor(Math.random() * this.quotes.length)]
  }

  /**
   * Render the QuoteWidget
   * @returns {HTMLElement} The widget's DOM element
   */
  render() {
    const wrapper = document.createElement("div")
    wrapper.className = "widget quote-widget"
    wrapper.id = this.id

    wrapper.innerHTML = `
      <div class="widget-header">
        <h2 class="widget-title">${this.title}</h2>
        <div class="widget-controls">
          <button class="widget-btn minimize-btn" title="Minimize">−</button>
          <button class="widget-btn close-btn" title="Close">✕</button>
        </div>
      </div>
      <div class="widget-content">
        <div class="quote-container">
          <blockquote class="quote-text">"${this.currentQuote.text}"</blockquote>
          <p class="quote-author">— ${this.currentQuote.author}</p>
        </div>
        <button class="btn btn-secondary refresh-quote-btn">New Quote</button>
      </div>
    `

    this.element = wrapper
    this.attachEventListeners()
    return wrapper
  }

  /**
   * Attach event listeners specific to QuoteWidget
   */
  attachEventListeners() {
    // Call parent method for basic controls
    super.attachEventListeners()

    if (!this.element) return

    const refreshBtn = this.element.querySelector(".refresh-quote-btn")
    if (refreshBtn) {
      const handler = () => this.refreshQuote()
      refreshBtn.addEventListener("click", handler)
      this.eventListeners.push({ element: refreshBtn, event: "click", handler })
    }
  }

  /**
   * Refresh and display a new quote
   */
  refreshQuote() {
    this.currentQuote = this.getRandomQuote()
    this.updateRender()
  }

  /**
   * Update the widget render
   */
  updateRender() {
    const newElement = this.render()
    if (this.element && this.element.parentNode) {
      this.element.parentNode.replaceChild(newElement, this.element)
    }
  }

  /**
   * Get widget data
   * @returns {Object} Widget data
   */
  getData() {
    return {
      ...super.getData(),
      currentQuote: this.currentQuote,
    }
  }
}
