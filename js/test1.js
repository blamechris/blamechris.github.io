var animationRunning = false;

function toggleAnimation() {
  var element = document.getElementById("animateMe");
  var button = document.getElementById("toggleButton");
  var link = document.getElementById("test2Link"); // Get the link to test2.html

  if (!animationRunning) {
    // Start the animation
    element.style.animation = 'rotate-scale-up 4s infinite alternate';
    button.textContent = 'Stop Animation';
    link.style.display = "block"; // Show the link
  } else {
    // Stop the animation
    element.style.animation = 'none';
    button.textContent = 'Start Animation';
    link.style.display = "none"; // Hide the link
  }

  // Toggle the animation state
  animationRunning = !animationRunning;

  // Invert colors of the body
  document.body.classList.toggle('inverted-colors');
}

document.getElementById('toggleButton').addEventListener('click', toggleAnimation);
