// Event List
const events = [
    {
        name: "Dance Show",
        date: "2026-06-10",
        seats: 20
    },
    {
        name: "Coding Workshop",
        date: "2024-01-10",
        seats: 15
    },
    {
        name: "Art Exhibition",
        date: "2026-07-01",
        seats: 0
    }
];

// Current Date
const today = new Date();

// Loop through events
events.forEach(function(event) {

    let eventDate = new Date(event.date);

    // Condition check
    if (eventDate > today && event.seats > 0) {

        console.log(
            `${event.name} is available with ${event.seats} seats`
        );

    } else {

        console.log(`${event.name} is hidden`);

    }
});

// Registration Function with Error Handling
function register(event) {

    try {

        // Throw error if seats are full
        if (event.seats <= 0) {

            throw new Error("No seats available");

        }

        // Reduce seats
        event.seats--;

        console.log(`Registered successfully for ${event.name}`);

    } catch (error) {

        console.log("Registration Error:", error.message);

    }
}

// Testing Registration
register(events[0]);

register(events[2]);