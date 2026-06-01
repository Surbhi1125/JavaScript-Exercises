const button = document.querySelector("#sendBtn");

const message = document.querySelector("#message");

button.addEventListener("click", function() {

    message.textContent = "Sending Data...";

    // Simulate Delay
    setTimeout(function() {

        fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: "Surbhi",
                    event: "Music Fest"
                })
            }
        )

        .then(function(response) {

            return response.json();

        })

        .then(function(data) {

            console.log(data);

            message.textContent =
                "Registration Successful";

        })

        .catch(function(error) {

            console.log(error);

            message.textContent =
                "Registration Failed";

        });

    }, 2000);

});