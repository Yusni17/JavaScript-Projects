
function full_sentence() {
    // Create three strings
    var part1 = "I am learning";
    var part2 = " JavaScript";
    var part3 = " string methods.";
    // concat() joins the strings together
    var sentence = part1.concat(part2, part3);
    // Display the result in the paragraph with id "Concat"
    document.getElementById("Concat").innerHTML = sentence;
}

// Utilizing the slice() method to display a section of a string
function slice_Method() {
    // Create a string
    var fruits = "Apple, Banana, Kiwi";
    // slice(7, 13) starts at index 7 and stops before index 13
    var section = fruits.slice(7, 13);
    // Display the result in the paragraph with id "Slice"
    document.getElementById("Slice").innerHTML = "The sliced part is: " + section;
}

// Utilizing the toString() method to return a number as a string
function string_Method() {
    // Create a number
    var number = 123;
    // toString() converts the number into a string
    var numberAsString = number.toString();
    // Display the result in the paragraph with id "ToString"
    document.getElementById("ToString").innerHTML = "The number as a string is: " + numberAsString;
}

// Utilizing the toPrecision() method to return a number with a specified length
function precision_method() {
    // Create a number with many decimal places
    var longNumber = 3.14159265;
    // toPrecision(4) keeps 4 significant digits
    var shortNumber = longNumber.toPrecision(4);
    // Display the result in the paragraph with id "Precision"
    document.getElementById("Precision").innerHTML = "The number with 4 digits is: " + shortNumber;
}