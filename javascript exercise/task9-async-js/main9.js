const loading = document.querySelector("#loading");

// Using Promise (.then and .catch)
fetch("https://jsonplaceholder.typicode.com/users")

.then(function(response) {

    return response.json();

})

.then(function(data) {

    console.log("Data Fetched:");
    console.log(data);

})

.catch(function(error) {

    console.log("Error:", error);

});

// Async/Await Version
async function fetchEvents() {

    try {

        loading.style.display = "block";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const data = await response.json();

        console.log(data);

        loading.style.display = "none";

    } catch(error) {

        console.log(error);

    }
}

fetchEvents();