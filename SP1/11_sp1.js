
// Event Registration Form
document.getElementById("registrationForm").addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get student details
    let name = document.getElementById("studentName").value;
    let eventName = document.getElementById("eventName").value;

    // Display confirmation message
    alert("Thank you " + name +
          "! You have successfully registered for " + eventName + ".");

    // Reset form
    document.getElementById("registrationForm").reset();

});
