// Countdown timer function
function countdown() {
    // Gets the input from the user
    var seconds = document.getElementById("seconds").value;

    // Function to perform the countdown
    function tick() {
        // Subtract 1 second
        seconds = seconds - 1;

        // Show the remaining seconds in the paragraph with id "timer"
        timer.innerHTML = seconds;

        // Keep counting while seconds are above 0, otherwise show the alert
        if (seconds > 0) {
            // setTimeout() pauses for 1000 milliseconds (1 second), then calls tick() again
            setTimeout(tick, 1000);
        } else {
            alert("Time's up!");
        }
    }

    // Start the countdown
    tick();
}

// ----- Image slideshow functions -----
// slideIndex remembers which slide is currently shown
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Dot (thumbnail) controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

// Show the slide that matches slideIndex and hide the others
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");

    // Wrap around at the ends
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }

    // Hide all slides
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Remove the active class from all dots
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    // Show the current slide and mark its dot as active
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}