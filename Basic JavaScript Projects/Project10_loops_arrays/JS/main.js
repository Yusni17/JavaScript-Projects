// Function that uses a for loop to go through an array
function Call_For_Loop() {
    // An array of values
    var instruments = ["Guitar", "Drums", "Piano", "Bass", "Violin"];
    var text = "";

    // The loop runs once for every item in the array (length = number of items)
    for (var i = 0; i < instruments.length; i++) {
        text += instruments[i] + "<br>";
    }

    // Display the result in the paragraph with id "Call_For_Loop"
    document.getElementById("Call_For_Loop").innerHTML = text;
}

// Function that contains an array and displays its values
function Array_Function() {
    // Create an array (a list of values in square brackets)
    var fruits = ["Apple", "Banana", "Kiwi", "Orange"];

    // fruits[1] is the second value, because counting starts at 0
    // Display one value and the whole array in the paragraph with id "Array"
    document.getElementById("Array").innerHTML =
        "The second fruit is " + fruits[1] + ". All fruits: " + fruits;
}

// Function that creates an object with const and displays property values
function constant_function() {
    // const creates a constant: the variable car cannot be reassigned,
    // but the properties of the object can be changed
    const car = {
        make: "Toyota",
        model: "Corolla",
        color: "Blue"
    };

    car.color = 2018;

    car.year = 2026;

    // Display a string that includes property values
    document.getElementById("Constant").innerHTML =
        "The car is a " + car.color + " " + car.make + " " + car.model + " from " + car.year + ".";
}

// Function that uses the let keyword
function let_function() {
    // let declares a variable that exists only inside its own block { }
    let x = 10;

    if (true) {
        // This is a different x: it exists only inside this block
        let x = 20;
    }

    // The outer x is still 10, because the inner let x did not change it
    document.getElementById("Let").innerHTML = "The value of x is " + x;
}

// Function that creates an object with let, including properties and a method
function object_function() {
    // let creates the object; it has properties (firstName, lastName, age) and a method (fullName)
    let person = {
        firstName: "Yusni",
        lastName: "Yusniev",
        age: 34,
        // A method is a function stored inside an object
        fullName: function () {
            // "this" refers to the person object
            return this.firstName + " " + this.lastName;
        }
    };

    // Call the method with () and display the result in the paragraph with id "Person"
    document.getElementById("Person").innerHTML =
        person.fullName() + " is " + person.age + " years old.";
}