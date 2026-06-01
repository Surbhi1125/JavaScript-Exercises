// Using const for fixed values
const eventName = "Music Fest";
const eventDate = "10 June 2026";

// Using let because seats can change
let availableSeats = 50;

// Template Literal for concatenation
let eventInfo = `
Event Name: ${eventName}
Event Date: ${eventDate}
Available Seats: ${availableSeats}
`;

console.log(eventInfo);

// User registers for event
availableSeats--;

console.log("Seats left after registration:", availableSeats);

// Adding one extra seat
availableSeats++;

console.log("Seats after adding one seat:", availableSeats);