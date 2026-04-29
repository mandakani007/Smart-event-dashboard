// ====================================
// Smart Event Dashboard - JavaScript
// Lab Assignment 1 - Web Dev II
// ====================================

// State management
let events = [];
let currentFilter = 'all';

// DOM Elements
const eventForm = document.getElementById('eventForm');
const eventsContainer = document.getElementById('eventsContainer');
const eventCount = document.getElementById('eventCount');
const filterButtons = document.querySelectorAll('.filter-btn');

// Load events from localStorage on page load
window.addEventListener('DOMContentLoaded', function() {
    loadEventsFromStorage();
    renderEvents();
});

// ====================================
// 1. EVENT FORM SUBMISSION
// ====================================
eventForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('eventName').value.trim();
    const date = document.getElementById('eventDate').value;
    const time = document.getElementById('eventTime').value;
    const location = document.getElementById('eventLocation').value.trim();
    const description = document.getElementById('eventDescription').value.trim();
    const category = document.getElementById('eventCategory').value;

    // Validate that all required fields are filled
    if (!name || !date || !time || !location || !category) {
        alert('Please fill in all required fields!');
        return;
    }

    // Create event object
    const event = {
        id: Date.now(), // Unique ID based on timestamp
        name: name,
        date: date,
        time: time,
        location: location,
        description: description,
        category: category,
        attended: false,
        createdAt: new Date()
    };

    // Add to events array
    events.push(event);
    
    // Save to localStorage
    saveEventsToStorage();
    
    // Clear form
    eventForm.reset();
    
    // Re-render events
    renderEvents();
});

// ====================================
// 2. RENDER EVENTS - DOM Manipulation
// ====================================
function renderEvents() {
    // Filter events based on current filter
    const filteredEvents = events.filter(event => {
        if (currentFilter === 'all') return true;
        return event.category === currentFilter;
    });

    // Update event counter
    eventCount.textContent = `(${filteredEvents.length})`;

    // Clear container
    eventsContainer.innerHTML = '';

    // Check if there are any events
    if (filteredEvents.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'empty-message';
        emptyMsg.textContent = currentFilter === 'all' 
            ? 'No events created yet. Create your first event!'
            : `No events found in ${currentFilter} category.`;
        eventsContainer.appendChild(emptyMsg);
        return;
    }

    // Create event cards
    filteredEvents.forEach(event => {
        const card = createEventCard(event);
        eventsContainer.appendChild(card);
    });
}

// ====================================
// 3. CREATE EVENT CARD - DOM Element Creation
// ====================================
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = `event-card ${event.attended ? 'attended' : ''}`;
    card.dataset.eventId = event.id;

    // Format date and time for display
    const dateObj = new Date(event.date);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    const categoryClass = `category-${event.category}`;

    // Build card HTML
    const cardHTML = `
        <div class="event-header">
            <h3 class="event-title">${escapeHtml(event.name)}</h3>
            <span class="event-category ${categoryClass}">${event.category}</span>
        </div>
        
        <div class="event-details">
            <div class="event-detail-row">
                <span class="detail-label">Date:</span>
                <span>${formattedDate}</span>
            </div>
            <div class="event-detail-row">
                <span class="detail-label">Time:</span>
                <span>${event.time}</span>
            </div>
            <div class="event-detail-row">
                <span class="detail-label">Location:</span>
                <span>${escapeHtml(event.location)}</span>
            </div>
        </div>
        
        ${event.description ? `
            <div class="event-description">${escapeHtml(event.description)}</div>
        ` : ''}
        
        <div class="event-actions">
            <button class="btn-sm btn-attend ${event.attended ? 'marked' : ''}" data-action="attend">
                ${event.attended ? 'Attended' : 'Mark Attended'}
            </button>
            <button class="btn-sm btn-delete" data-action="delete">Delete</button>
        </div>
    `;

    card.innerHTML = cardHTML;
    return card;
}

// ====================================
// 4. EVENT DELEGATION - Handle card actions
// ====================================
eventsContainer.addEventListener('click', function(e) {
    // Find the closest button element
    const button = e.target.closest('button[data-action]');
    
    if (!button) return;

    const action = button.dataset.action;
    const card = e.target.closest('.event-card');
    const eventId = parseInt(card.dataset.eventId);

    if (action === 'attend') {
        handleAttendEvent(eventId);
    } else if (action === 'delete') {
        handleDeleteEvent(eventId);
    }
});

// ====================================
// 5. EVENT HANDLERS
// ====================================

function handleAttendEvent(eventId) {
    const event = events.find(e => e.id === eventId);
    
    if (event) {
        event.attended = !event.attended;
        saveEventsToStorage();
        renderEvents();
    }
}

function handleDeleteEvent(eventId) {
    // Show confirmation
    if (confirm('Are you sure you want to delete this event?')) {
        // Find index and remove
        const index = events.findIndex(e => e.id === eventId);
        if (index > -1) {
            events.splice(index, 1);
            saveEventsToStorage();
            renderEvents();
        }
    }
}

// ====================================
// 6. FILTER HANDLING - Event Delegation
// ====================================
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Update current filter
        currentFilter = this.dataset.filter;
        
        // Re-render events
        renderEvents();
    });
});

// ====================================
// 7. UTILITY FUNCTIONS
// ====================================

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Save events to localStorage
function saveEventsToStorage() {
    try {
        localStorage.setItem('smartEventDashboard', JSON.stringify(events));
    } catch (e) {
        console.error('Failed to save events to localStorage:', e);
    }
}

// Load events from localStorage
function loadEventsFromStorage() {
    try {
        const stored = localStorage.getItem('smartEventDashboard');
        if (stored) {
            events = JSON.parse(stored);
        }
    } catch (e) {
        console.error('Failed to load events from localStorage:', e);
        events = [];
    }
}

// ====================================
// 8. DOM DEBUGGING / CONSOLE LOGGING
// ====================================

// Log when page is ready
console.log('Smart Event Dashboard loaded successfully');
console.log('Total events:', events.length);

// Add helper function for debugging
window.debugEvents = function() {
    console.table(events);
};

// Add helper function to clear all events
window.clearAllEvents = function() {
    if (confirm('This will delete ALL events. Are you sure?')) {
        events = [];
        saveEventsToStorage();
        renderEvents();
        console.log('All events cleared');
    }
};

console.log('Type debugEvents() to see all events');
console.log('Type clearAllEvents() to delete all events');
