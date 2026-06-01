const events = [
    {
        name: "Music Fest",
        category: "Music"
    },
    {
        name: "Painting Show",
        category: "Art"
    }
];

const eventContainer = document.querySelector("#events");

// Display Events
function displayEvents(eventList) {

    eventContainer.innerHTML = "";

    eventList.forEach(function(event) {

        let div = document.createElement("div");

        div.innerHTML = `
            <h3>${event.name}</h3>
            <button onclick="registerEvent('${event.name}')">
                Register
            </button>
        `;

        eventContainer.appendChild(div);

    });
}

// Register Button Event
function registerEvent(name) {

    alert(`Registered for ${name}`);

}

// onchange Event
document
.querySelector("#categoryFilter")
.onchange = function() {

    let selected = this.value;

    if (selected === "All") {

        displayEvents(events);

    } else {

        let filtered = events.filter(function(event) {

            return event.category === selected;

        });

        displayEvents(filtered);

    }
};

// keydown Event
document
.querySelector("#searchBox")
.addEventListener("keydown", function() {

    let text = this.value.toLowerCase();

    let searched = events.filter(function(event) {

        return event.name.toLowerCase().includes(text);

    });

    displayEvents(searched);

});

// Initial Display
displayEvents(events);