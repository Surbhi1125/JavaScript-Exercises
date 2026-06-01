const form = document.querySelector("#registrationForm");

const errorMsg = document.querySelector("#errorMsg");

form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Access form elements
    const name = form.elements["username"].value;

    const email = form.elements["email"].value;

    const selectedEvent = form.elements["event"].value;

    // Validation
    if (
        name === "" ||
        email === "" ||
        selectedEvent === ""
    ) {

        errorMsg.textContent =
            "All fields are required";

        return;
    }

    errorMsg.textContent = "";

    console.log("Name:", name);

    console.log("Email:", email);

    console.log("Selected Event:", selectedEvent);

    alert("Registration Successful");

});