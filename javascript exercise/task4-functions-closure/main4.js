// Array to store events
const events = [];

// Function to Add Event
function addEvent(name, category) {

    const event = {
        name: name,
        category: category
    };

    events.push(event);

    console.log(`${name} added successfully`);
}

// Function to Register User
function registerUser(eventName, userName) {

    console.log(`${userName} registered for ${eventName}`);
}

// Higher-Order Function with Callback
function filterEventsByCategory(category, callback) {

    const filteredEvents = events.filter(function(event) {

        return event.category === category;

    });

    callback(filteredEvents);
}

// Closure Example
function registrationTracker() {

    let totalRegistrations = 0;

    return function () {

        totalRegistrations++;

        return totalRegistrations;
    };
}

// Creating Closure
const musicRegistration = registrationTracker();

// Adding Events
addEvent("Rock Concert", "Music");

addEvent("Painting Workshop", "Art");

// Registering Users
registerUser("Rock Concert", "Surbhi");

// Tracking Registrations
console.log(
    "Music Registrations:",
    musicRegistration()
);

console.log(
    "Music Registrations:",
    musicRegistration()
);

// Using Callback Function
filterEventsByCategory(
    "Music",
    function(filteredEvents) {

        console.log("Filtered Events:");

        filteredEvents.forEach(function(event) {

            console.log(event.name);

        });

    }
);