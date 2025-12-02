/**
 * ToDoWidget Class
 * A widget for managing a to-do list with add, delete, and mark-complete functionality
 * Inherits from UIComponent
 */

import UIComponent from "./UIComponent.js"

export default class ToDoWidget extends UIComponent {
  /**
   * Constructor for ToDoWidget
   * @param {Object} config - Configuration object
   * @param {string} config.title - Title of the widget
   * @param {string} config.id - Unique identifier
   * @param {Array} config.defaultTasks - Initial tasks to populate the list
   */
  constructor(config = {}) {
    super(config)
    this.tasks = []
    this.taskIdCounter = 0

    // Initialize with default tasks
    if (config.defaultTasks && Array.isArray(config.defaultTasks)) {
      config.defaultTasks.forEach((task) => {
        this.addTask(task)
      })
    }
  }

  /**
   * Render the ToDoWidget
   * @returns {HTMLElement} The widget's DOM element
   */
  render() {
    const wrapper = document.createElement("div")
    wrapper.className = "widget todo-widget"
    wrapper.id = this.id

    const tasksHTML = this.tasks
      .map(
        (task) => `
      <li class="todo-item ${task.completed ? "completed" : ""}" data-task-id="${task.id}">
        <input type="checkbox" class="todo-checkbox" ${task.completed ? "checked" : ""}>
        <span class="todo-text">${this.escapeHtml(task.text)}</span>
        <button class="todo-delete" data-task-id="${task.id}">🗑️</button>
      </li>
    `,
      )
      .join("")

    wrapper.innerHTML = `
      <div class="widget-header">
        <h2 class="widget-title">${this.title}</h2>
        <div class="widget-controls">
          <button class="widget-btn minimize-btn" title="Minimize">−</button>
          <button class="widget-btn close-btn" title="Close">✕</button>
        </div>
      </div>
      <div class="widget-content">
        <div class="todo-input-group">
          <input 
            type="text" 
            class="todo-input" 
            placeholder="Add a new task..."
            aria-label="New task input"
          >
          <button class="btn btn-small add-task-btn">Add</button>
        </div>
        <ul class="todo-list">
          ${tasksHTML}
        </ul>
        <p class="todo-counter">${this.tasks.length} task(s) • ${this.tasks.filter((t) => t.completed).length} completed</p>
      </div>
    `

    this.element = wrapper
    this.attachEventListeners()
    return wrapper
  }

  /**
   * Attach event listeners specific to ToDoWidget
   */
  attachEventListeners() {
    // Call parent method for basic controls
    super.attachEventListeners()

    if (!this.element) return

    const addBtn = this.element.querySelector(".add-task-btn")
    const input = this.element.querySelector(".todo-input")
    const deleteButtons = this.element.querySelectorAll(".todo-delete")
    const checkboxes = this.element.querySelectorAll(".todo-checkbox")

    // Add task button
    if (addBtn) {
      const handler = () => this.handleAddTask()
      addBtn.addEventListener("click", handler)
      this.eventListeners.push({ element: addBtn, event: "click", handler })
    }

    // Input field - add task on Enter
    if (input) {
      const handler = (e) => {
        if (e.key === "Enter") {
          this.handleAddTask()
        }
      }
      input.addEventListener("keypress", handler)
      this.eventListeners.push({ element: input, event: "keypress", handler })
    }

    // Delete buttons
    deleteButtons.forEach((btn) => {
      const handler = (e) => {
        const taskId = Number.parseInt(btn.dataset.taskId)
        this.deleteTask(taskId)
      }
      btn.addEventListener("click", handler)
      this.eventListeners.push({ element: btn, event: "click", handler })
    })

    // Checkboxes for completion
    checkboxes.forEach((checkbox) => {
      const handler = (e) => {
        const taskId = Number.parseInt(e.target.closest(".todo-item").dataset.taskId)
        this.toggleComplete(taskId)
      }
      checkbox.addEventListener("change", handler)
      this.eventListeners.push({ element: checkbox, event: "change", handler })
    })
  }

  /**
   * Handle adding a new task
   */
  handleAddTask() {
    const input = this.element.querySelector(".todo-input")
    if (input && input.value.trim()) {
      this.addTask(input.value.trim())
      input.value = ""
      this.updateRender()
    }
  }

  /**
   * Add a task to the list
   * @param {string} text - Task text
   */
  addTask(text) {
    const task = {
      id: this.taskIdCounter++,
      text: text,
      completed: false,
      createdAt: new Date(),
    }
    this.tasks.push(task)
  }

  /**
   * Delete a task by ID
   * @param {number} taskId - ID of the task to delete
   */
  deleteTask(taskId) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId)
    this.updateRender()
  }

  /**
   * Toggle task completion status
   * @param {number} taskId - ID of the task to toggle
   */
  toggleComplete(taskId) {
    const task = this.tasks.find((t) => t.id === taskId)
    if (task) {
      task.completed = !task.completed
      this.updateRender()
    }
  }

  /**
   * Update the widget render without recreating the entire element
   * Preserves the element reference and focus
   */
  updateRender() {
    const newElement = this.render()
    if (this.element && this.element.parentNode) {
      this.element.parentNode.replaceChild(newElement, this.element)
    }
  }

  /**
   * Escape HTML special characters for security
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  escapeHtml(text) {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
  }

  /**
   * Get widget data for persistence
   * @returns {Object} Widget data including tasks
   */
  getData() {
    return {
      ...super.getData(),
      tasks: this.tasks,
    }
  }
}
