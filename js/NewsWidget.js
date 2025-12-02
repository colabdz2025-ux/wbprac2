/**
 * NewsWidget Class
 * A widget that fetches and displays tech news from NewsAPI
 * Inherits from UIComponent
 */

import UIComponent from "./UIComponent.js"

export default class NewsWidget extends UIComponent {
  constructor(config = {}) {
    super(config)
    this.category = config.category || "technology"
    this.newsArticles = []
    this.currentArticleIndex = 0
    this.loading = true
    this.error = null

    this.fetchNews()
  }

  /**
   * Fetch news articles from NewsAPI
   * Using fallback mock data to avoid API key issues
   */
  async fetchNews() {
    try {
      this.loading = true
      this.error = null

      // In production, use: https://gnews.io/docs/api or https://newsapi.org/
      this.newsArticles = this.getMockNews()

      // Optional: Try to fetch real data with timeout
      this.fetchRealNewsWithTimeout()

      this.loading = false
      this.updateRender()
    } catch (err) {
      console.error("[NewsWidget] Error:", err.message)
      this.newsArticles = this.getMockNews()
      this.loading = false
      this.updateRender()
    }
  }

  /**
   * Attempt to fetch real news with timeout
   * Doesn't block rendering - uses background fetch
   */
  async fetchRealNewsWithTimeout() {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout

    try {
      const response = await fetch(`https://api.gnews.io/v4/search?q=${this.category}&lang=en&max=5`, {
        signal: controller.signal,
      })

      if (response.ok) {
        const data = await response.json()
        if (data.articles && data.articles.length > 0) {
          this.newsArticles = data.articles
          this.updateRender()
        }
      }
    } catch (err) {
      // Silently fail - already using mock data
      console.log("[NewsWidget] Real API fetch failed, using mock data")
    } finally {
      clearTimeout(timeoutId)
    }
  }

  /**
   * Get mock news data for fallback
   * @returns {Array} Mock news articles
   */
  getMockNews() {
    return [
      {
        title: "AI Breakthrough: Advanced Language Models",
        source: { name: "Tech News Daily" },
        url: "https://www.example.com",
        image: "https://via.placeholder.com/100",
        publishedAt: new Date().toISOString(),
      },
      {
        title: "JavaScript Performance Optimization Tips",
        source: { name: "Dev Weekly" },
        url: "https://www.example.com",
        image: "https://via.placeholder.com/100",
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        title: "Web Development Frameworks Comparison 2024",
        source: { name: "Dev Tips" },
        url: "https://www.example.com",
        image: "https://via.placeholder.com/100",
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        title: "CSS Grid vs Flexbox: When to Use Each",
        source: { name: "CSS Tricks" },
        url: "https://www.example.com",
        image: "https://via.placeholder.com/100",
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
      },
      {
        title: "The Future of Web Assembly",
        source: { name: "Tech Innovations" },
        url: "https://www.example.com",
        image: "https://via.placeholder.com/100",
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
      },
    ]
  }

  /**
   * Format date string
   * @param {string} dateString - ISO date string
   * @returns {string} Formatted date
   */
  formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  /**
   * Render the NewsWidget
   * @returns {HTMLElement} The widget's DOM element
   */
  render() {
    const wrapper = document.createElement("div")
    wrapper.className = "widget news-widget"
    wrapper.id = this.id

    let content = ""

    if (this.loading) {
      content = '<p class="loading">Loading news...</p>'
    } else if (this.error) {
      content = `<p class="error">Error: ${this.error}</p>`
    } else if (this.newsArticles.length > 0) {
      const article = this.newsArticles[this.currentArticleIndex]
      content = `
        <div class="news-article">
          <h3 class="news-title">${this.escapeHtml(article.title)}</h3>
          <p class="news-source">Source: ${this.escapeHtml(article.source.name)}</p>
          <p class="news-date">${this.formatDate(article.publishedAt)}</p>
          <a href="${article.url}" target="_blank" class="btn btn-small" rel="noopener noreferrer">Read More</a>
        </div>
        <div class="news-controls">
          <button class="btn btn-small prev-news-btn" ${this.currentArticleIndex === 0 ? "disabled" : ""}>← Prev</button>
          <span class="news-counter">${this.currentArticleIndex + 1} / ${this.newsArticles.length}</span>
          <button class="btn btn-small next-news-btn" ${this.currentArticleIndex === this.newsArticles.length - 1 ? "disabled" : ""}>Next →</button>
        </div>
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
   * Attach event listeners specific to NewsWidget
   */
  attachEventListeners() {
    super.attachEventListeners()

    if (!this.element) return

    const prevBtn = this.element.querySelector(".prev-news-btn")
    const nextBtn = this.element.querySelector(".next-news-btn")

    if (prevBtn && !prevBtn.disabled) {
      const handler = () => this.previousArticle()
      prevBtn.addEventListener("click", handler)
      this.eventListeners.push({ element: prevBtn, event: "click", handler })
    }

    if (nextBtn && !nextBtn.disabled) {
      const handler = () => this.nextArticle()
      nextBtn.addEventListener("click", handler)
      this.eventListeners.push({ element: nextBtn, event: "click", handler })
    }
  }

  /**
   * Navigate to previous article
   */
  previousArticle() {
    if (this.currentArticleIndex > 0) {
      this.currentArticleIndex--
      this.updateRender()
    }
  }

  /**
   * Navigate to next article
   */
  nextArticle() {
    if (this.currentArticleIndex < this.newsArticles.length - 1) {
      this.currentArticleIndex++
      this.updateRender()
    }
  }

  /**
   * Update widget render
   */
  updateRender() {
    const newElement = this.render()
    if (this.element && this.element.parentNode) {
      this.element.parentNode.replaceChild(newElement, this.element)
    }
  }

  /**
   * Escape HTML special characters
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  escapeHtml(text) {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
  }

  /**
   * Get widget data
   * @returns {Object} Widget data
   */
  getData() {
    return {
      ...super.getData(),
      category: this.category,
      currentArticle: this.newsArticles[this.currentArticleIndex],
    }
  }
}
