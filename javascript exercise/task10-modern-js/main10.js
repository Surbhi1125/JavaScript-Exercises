// let and const
const eventName = "Music Fest";

let seats = 50;

// Default Parameter
function showEvent(name = "Unknown Event") {

    console.log(name);

}

showEvent(eventName);

// Destructuring
const event = {
    name: "Dance Show",
    date: "10 June 2026",
    category: "Dance"
};

const { name, date, category } = event;

console.log(name);
console.log(date);
console.log(category);

// Spread Operator
const events = [
    "Music Fest",
    "Art Show"
];

const clonedEvents = [...events];

console.log(clonedEvents);

// Filtering
const filtered = clonedEvents.filter(function(event) {

    return event.includes("Music");

});

console.log(filtered);