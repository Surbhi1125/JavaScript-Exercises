// Event Data
const events = [
    {
        name: "Music Fest",
        seats: 10
    },
    {
        name: "Art Workshop",
        seats: 5
    }
];

// Access DOM Element
const container = document.querySelector("#eventContainer");

// Create Event Cards
events.forEach(function(event) {

    let card = document.createElement("div");

    card.innerHTML = `
        <h3>${event.name}</h3>
        <p>Seats: ${event.seats}</p>
    `;

    container.appendChild(card);

});

// Update UI Function
function register(eventIndex) {

    events[eventIndex].seats--;

    container.innerHTML = "";

    events.forEach(function(event) {

        let card = document.createElement("div");

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Seats: ${event.seats}</p>
        `;

        container.appendChild(card);

    });
}

// Test Update
register(0);