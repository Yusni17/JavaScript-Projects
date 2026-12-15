// Function that reads the data-* attributes of the clicked button
function show_data(id) {
    // Find the button by its id
    var car = document.getElementById(id);

    // dataset gives access to data-* attributes (data-make becomes dataset.make)
    var make = car.dataset.make;
    var model = car.dataset.model;
    var year = car.dataset.year;

    // Display the values in the paragraph with id "Info"
    document.getElementById("Info").innerHTML =
        "This is a " + year + " " + make + " " + model + ".";
}