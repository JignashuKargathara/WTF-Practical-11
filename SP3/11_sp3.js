
// Function to display project information
function showProject(projectName) {

    alert("You selected: " + projectName);

}


// Contact Form Submission
document.getElementById("contactForm").addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user's name
    let name = document.getElementById("name").value;

    // Display confirmation message
    alert("Thank you " + name + "! Your message has been received.");

    // Reset form
    document.getElementById("contactForm").reset();

});
