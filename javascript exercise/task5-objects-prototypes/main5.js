// Event Class
class Event {

    constructor(name, seats) {

        this.name = name;
        this.seats = seats;
    }
}

// Adding Method to Prototype
Event.prototype.checkAvailability = function () {

    if (this.seats > 0) {

        return "Seats Available";

    } else {

        return "Event Full";

    }
};

// Creating Event Objects
const event1 = new Event("Tech Conference", 25);

const event2 = new Event("Gaming Tournament", 0);

// Checking Availability
console.log(event1.checkAvailability());

console.log(event2.checkAvailability());

// Display Object Keys and Values
console.log("Event Details:");

Object.entries(event1).forEach(function([key, value]) {

    console.log(`${key}: ${value}`);

});
