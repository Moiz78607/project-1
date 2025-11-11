// Wait for the HTML document to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // Select all the game cards
    const gameCards = document.querySelectorAll('.game-card');

    // Add a click event listener to each card
    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            // Get the game title from the h3 element inside the card
            const gameTitle = card.querySelector('h3').textContent;
            
            // Log a message to the browser's console
            console.log('You clicked on the game: ${gameTitle}');

            // Optional: You can also show an alert
             alert('You clicked on ${gameTitle}');
        });
    });

});