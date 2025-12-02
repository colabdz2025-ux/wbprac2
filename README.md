# Personal Productivity Dashboard

A modern, object-oriented dashboard application built with vanilla JavaScript (ES6 modules) that demonstrates advanced OOP principles, API integration, and responsive UI design.

## Features

### Widgets
- **ToDo Widget**: Manage your daily tasks with add, delete, and completion tracking
- **Quote Widget**: Get inspired with daily motivational quotes
- **Weather Widget**: Real-time weather data from Open-Meteo API
- **News Widget**: Latest tech news from GNews API

### Architecture
- **OOP Design**: Inheritance, encapsulation, and polymorphism
- **ES6 Modules**: Clean, modular code structure
- **Event Management**: Proper event listener cleanup
- **Responsive Design**: Works on all device sizes

## Project Structure

\`\`\`
dashboard/
├── index.html
├── main.js
├── js/
│   ├── UIComponent.js      # Base class for all widgets
│   ├── ToDoWidget.js       # ToDo list widget
│   ├── QuoteWidget.js      # Inspirational quotes
│   ├── WeatherWidget.js    # Weather data (API)
│   ├── NewsWidget.js       # Tech news (API)
│   └── Dashboard.js        # Main dashboard manager
├── styles/
│   ├── main.css            # Global styles
│   └── components.css      # Widget-specific styles
└── README.md
\`\`\`

## Class Hierarchy

\`\`\`
UIComponent (Base Class)
├── ToDoWidget
├── QuoteWidget
├── WeatherWidget
└── NewsWidget

Dashboard (Manager Class)
└── Manages collection of widgets
\`\`\`

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required!

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/dashboard.git
cd dashboard
\`\`\`

2. Open in browser:
\`\`\`bash
# Option 1: Use Python
python -m http.server 8000

# Option 2: Use Node.js
npx http-server

# Option 3: Use VS Code Live Server extension
\`\`\`

3. Visit `http://localhost:8000` in your browser

## Usage

### Adding Widgets
- Click "Add ToDo" to add a task management widget
- Click "Add Quote" to add an inspiration widget
- Click "Add Weather" to add weather information
- Click "Add News" to add news feeds

### Managing Widgets
- **Minimize**: Click the "−" button to collapse a widget
- **Close**: Click the "✕" button to remove a widget
- **Interact**: Each widget has its own functionality

### ToDo Widget
- Type a task and press Enter or click "Add"
- Check the checkbox to mark tasks complete
- Click the delete icon (🗑️) to remove tasks

### Other Widgets
- Quote Widget: Click "New Quote" for inspiration
- Weather Widget: Click "Refresh" to update data
- News Widget: Navigate with Previous/Next buttons

## API Integration

### Weather API
Uses [Open-Meteo](https://open-meteo.com/) (free, no key required):
- Current temperature, conditions, and wind speed
- Real-time data for any location

### News API
Uses [GNews](https://gnews.io/) (free tier available):
- Latest tech news
- Multiple categories supported
- Fallback to mock data if API is unavailable

## OOP Principles Demonstrated

### 1. Inheritance
- All widgets inherit from `UIComponent`
- Shared functionality: minimize, close, destroy

### 2. Encapsulation
- Private data stored as instance properties
- Methods encapsulate widget logic
- Event listeners properly managed

### 3. Polymorphism
- Each widget implements `render()` differently
- Dashboard manages different widget types through common interface

### 4. Single Responsibility
- UIComponent: Base functionality
- Dashboard: Widget lifecycle management
- Each Widget: Specific functionality

## Code Quality

- **ES6+ Features**: Modules, arrow functions, destructuring, template literals
- **Clean Code**: DRY principle, meaningful names, single responsibility
- **Error Handling**: Try-catch blocks, API fallbacks
- **Performance**: Efficient DOM manipulation, proper cleanup
- **Accessibility**: Semantic HTML, ARIA labels, keyboard support

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (14+)
- IE11: ❌ Not supported (uses ES6 modules)

## Troubleshooting

### Widgets not appearing?
- Check browser console for errors (F12)
- Ensure JavaScript is enabled
- Try a different browser

### Weather/News not loading?
- Check your internet connection
- APIs may be temporarily unavailable
- Widget uses fallback mock data

### Styling issues?
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Check CSS file is loaded

## Deployment to GitHub Pages

1. Create a GitHub repository
2. Push code to `main` branch
3. In repository settings, enable GitHub Pages
4. Select `main` branch as source
5. Visit `https://yourusername.github.io/dashboard`

## Future Enhancements

- [ ] Local storage for task persistence
- [ ] Drag-and-drop widget reordering
- [ ] More widget types
- [ ] Dark mode toggle
- [ ] Settings panel
- [ ] Widget data export
- [ ] Animation effects

## License

MIT License - feel free to use this project for learning!

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues or questions, please open a GitHub issue.

---

**Built with ❤️ using ES6 Modules and OOP Principles**
