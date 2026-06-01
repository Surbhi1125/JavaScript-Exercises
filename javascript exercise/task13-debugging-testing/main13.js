const button = document.querySelector("#submitBtn");

button.addEventListener("click", function() {

    console.log("Step 1: Button Clicked");

    const userData = {
        name: "Surbhi",
        event: "Dance Show"
    };

    console.log("Step 2: User Data Created");

    console.log(userData);

    fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)
        }
    )

    .then(function(response) {

        console.log("Step 3: Response Received");

        return response.json();

    })

    .then(function(data) {

        console.log("Step 4: Data Processed");

        console.log(data);

    })

    .catch(function(error) {

        console.log("Error Found:");

        console.log(error);

    });

});