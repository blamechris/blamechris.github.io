// Get the high scores from localStorage
let highScores = JSON.parse(localStorage.getItem('highScores')) || [];

// Get the high scores list element
let highScoresList = document.getElementById('highScoresList');

// Add each high score to the list
for (let score of highScores) {
    let listItem = document.createElement('li');
    listItem.textContent = `${score.initials}: ${score.score}`;
    highScoresList.appendChild(listItem);
}

// Clear high scores button functionality
document.getElementById('clearScores').addEventListener('click', function() {
    localStorage.removeItem('highScores'); // Clears the high scores from storage
    highScoresList.innerHTML = ''; // Clears the list from the display
});
