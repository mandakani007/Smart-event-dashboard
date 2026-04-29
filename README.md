# Smart Event Dashboard - Lab Assignment 1

## Assignment Overview
A hands-on lab designed to strengthen your understanding of JavaScript DOM manipulation using pure Vanilla JavaScript. This application allows users to create, view, interact with, and manage event cards without using any external libraries or frameworks.

## Learning Objectives Achieved

DOM Traversal and Manipulation
- Dynamic element creation using createElement()
- DOM element removal using splice() and re-rendering
- Element selection using getElementById(), querySelectorAll(), closest()

Dynamic HTML Element Creation
- Event cards created programmatically with innerHTML
- Form validation before creating events
- Real-time rendering of events

Event Handling
- Form submission with addEventListener('submit')
- Click events with delegation
- Filter button interactions
- Multiple event listeners for different interactions

Event Delegation
- Single listener on container (eventsContainer) handles all card actions
- Using e.target.closest() to find action buttons
- Efficient event handling for dynamically created elements

Text Content Comparison
- textContent used for security (avoiding XSS)
- innerHTML used for structured HTML content
- innerText considered for display purposes

DevTools Debugging
- Console logging for debugging
- debugEvents() function to inspect all events
- Error handling for localStorage operations

---

## Technology Stack
- HTML5 - Semantic structure with form elements
- CSS3 - Modern styling with CSS Grid, Flexbox
- Vanilla JavaScript - No frameworks or libraries

---

## Project Structure
```
web dev assignments/
├── index.html      # HTML structure
├── styles.css      # CSS styling
├── script.js       # JavaScript DOM manipulation
└── README.md       # Documentation
```

---

## Features

### 1. Event Creation Form
- Input fields for: Event Name, Date, Time, Location, Description, Category
- Form validation to ensure all required fields are filled
- Automatic form reset after event creation
- Real-time category selection

### 2. Dynamic Event Cards
- Cards created dynamically based on user input
- Each card displays:
  - Event name with category badge
  - Date, time, and location
  - Event description (truncated)
  - Action buttons
- Visual indication for attended events
- Smooth transitions when cards are added

### 3. DOM Traversal & Selection
- document.getElementById() - Get specific input fields
- document.querySelectorAll() - Get all filter buttons
- element.closest() - Find parent event card
- element.dataset - Access data attributes

### 4. Event Handling & Interaction
- Form Submission: eventForm.addEventListener('submit')
- Button Clicks: Handled through event delegation
- Filter Clicks: Category filtering with active state
- Mark Attended: Toggle event attended status
- Delete Event: Remove events from list with confirmation

### 5. Event Delegation
```javascript
eventsContainer.addEventListener('click', function(e) {
    const button = e.target.closest('button[data-action]');
    const action = button.dataset.action;
    // Handle different actions
});
```
- Single event listener for multiple dynamically created elements
- Efficient memory usage
- Works for present and future elements

### 6. Text & Style Manipulation
- Dynamic class addition/removal (.attended, .active)
- Style changes through CSS classes
- Text content manipulation with textContent
- HTML content building with innerHTML
- XSS protection using escapeHtml() function

---

## How to Use

### Running the Application
1. Open index.html in a web browser
2. The dashboard will load with any previously saved events

### Creating an Event
1. Fill in the Event Creation Form:
   - Event Name (required)
   - Date (required)
   - Time (required)
   - Location (required)
   - Description (optional)
   - Category (required) - Choose from: Work, Personal, Social, Sports, Other
2. Click "Create Event" button
3. Event card will appear in the events section

### Filtering Events
1. Click filter buttons to view events by category
2. "All" button shows all created events
3. Active filter button is highlighted

### Managing Events
- Mark Attended: Click "Mark Attended" to toggle attendance status
  - Attended events appear slightly faded
  - Button shows "Attended" when marked
- Delete Event: Click "Delete" button to remove an event
  - Confirmation dialog appears before deletion

### Data Persistence
- All events are automatically saved to browser's localStorage
- Events persist even after closing the browser
- Use clearAllEvents() in console to delete all events

---

## DOM Methods Used

### Element Selection
- document.getElementById(id) - Get element by ID
- document.querySelectorAll(selector) - Get all matching elements
- element.closest(selector) - Find closest ancestor element
- element.querySelector(selector) - Get first matching element

### Element Creation & Manipulation
- document.createElement(tag) - Create new HTML element
- element.appendChild(child) - Add child element
- element.innerHTML - Set/get HTML content
- element.textContent - Set/get text content
- element.dataset - Access data attributes

### Event Methods
- addEventListener(event, callback) - Add event listener
- event.preventDefault() - Prevent default behavior
- event.target - Get clicked element
- e.target.closest() - Event delegation pattern

### Array Methods
- Array.filter() - Filter events by category
- Array.find() - Find event by ID
- Array.findIndex() - Find event index
- Array.splice() - Remove event from array

### Storage Methods
- localStorage.setItem(key, value) - Save data
- localStorage.getItem(key) - Retrieve data

---

## Debugging

### Browser Console Commands
```javascript
// View all events in table format
debugEvents()

// Delete all events (with confirmation)
clearAllEvents()

// Check events array directly
console.log(events)

// Check current filter
console.log(currentFilter)
```

### Opening DevTools
- Windows/Linux: Ctrl + Shift + I or F12
- Mac: Cmd + Option + I

---

## Styling

- Clean, minimal design focused on usability
- Responsive layout with CSS Grid
- Works on desktop, tablet, and mobile
- Smooth transitions for interactive elements
- Color-coded event categories
- Attended events marked with different styling

---

## Code Quality

- Clean code with well-organized sections
- DRY Principle: Reusable functions (createEventCard, renderEvents)
- Error handling: Try-catch for localStorage operations
- Security: HTML escaping to prevent XSS attacks
- Performance: Event delegation for efficient event handling
- Accessibility: Semantic HTML with proper form labels

---

## Assignment Rubric Checklist

| Criteria | Details | Status |
|----------|---------|--------|
| Functionality | Form creation, card rendering, filtering, delete, mark attended | Complete |
| UI | Clean, responsive layout | Complete |
| Clean Code | Well-structured, commented, reusable functions | Complete |
| Total | 2.5 marks | Complete |

---

## Learning Resources

### DOM Manipulation Concepts
- Event Delegation: Handling events on dynamically created elements
- Event Bubbling: Understanding event flow in the DOM
- DOM Traversal: Navigating parent/child relationships
- XSS Prevention: Escaping user input

### Best Practices
- Use textContent instead of innerHTML for text
- Use event delegation for performance
- Validate form input before processing
- Store complex data in objects/arrays
- Use localStorage for persistence

---

## Testing Checklist

- Create multiple events with different categories
- Filter by each category
- Mark events as attended
- Delete events with confirmation
- Verify events persist after page reload
- Test form validation
- Check responsive design on mobile
- Verify all event details display correctly
- Test with long event names and descriptions
- Check browser console for errors

---

## Assignment Completed
This Smart Event Dashboard demonstrates mastery of:
- Core DOM manipulation and traversal
- Event handling and delegation
- Dynamic HTML creation
- Form handling and validation
- Data persistence with localStorage
- Clean, maintainable code structure

---

Created for: Web Dev II - Advanced JS & React
Lab Assignment: 1 - Smart Event Dashboard
Mode: 100% In-Class Lab Practical
Duration: 30-40 minutes
