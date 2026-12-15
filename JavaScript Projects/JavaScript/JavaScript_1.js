// Function that uses a switch statement
function animal_function() {
    // Get the text the user typed and make it lowercase
    var animal = document.getElementById("Animal").value.toLowerCase();
    var message;

    // The switch statement compares animal with each case
    switch (animal) {
        case "dog":
            message = "Dogs are loyal friends.";
            break; // break stops the switch after a match
        case "cat":
            message = "Cats love to sleep.";
            break;
        case "bird":
            message = "Birds can fly.";
            break;
        case "fish":
            message = "Fish live in water.";
            break;
        default:
            // default runs when no case matches
            message = "I don't know this animal.";
    }

    // Display the message in the paragraph with id "Result"
    document.getElementById("Result").innerHTML = message;
}

// Function that uses the getElementsByClassName() method
function class_function() {
    // Returns a collection of all elements with the class "color"
    var colors = document.getElementsByClassName("color");

    // Change the text of the second element (index 1, because counting starts at 0)
    colors[1].innerHTML = "This paragraph was changed by JavaScript!";

    // Loop through the whole collection and change the text colour of every element
    for (var i = 0; i < colors.length; i++) {
        colors[i].style.color = "purple";
    }
}