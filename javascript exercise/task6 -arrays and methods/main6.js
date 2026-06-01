// Array of Events
let events = [
    "Music Concert",
    "Baking Workshop",
    "Dance Show"
];

// Add new event using push()
events.push("Coding Seminar");

console.log("All Events:");
console.log(events);

// Filter only music events
let musicEvents = events.filter(function(event) {

    return event.includes("Music");

});

console.log("Music Events:");
console.log(musicEvents);

// Format display cards using map()
let formattedEvents = events.map(function(event) {

    return `Workshop on ${event}`;

});

console.log("Formatted Events:");
console.log(formattedEvents);
