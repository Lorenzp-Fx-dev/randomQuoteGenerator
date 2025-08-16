function randomQuoteGenerator() {
    const quotes = [
        "The only limit to our realization of tomorrow is our doubts of today.",
        "The future belongs to those who believe in the beauty of their dreams.",
        "Do not wait to strike till the iron is hot, but make it hot by striking.",
        "Success usually comes to those who are too busy to be looking for it.",
        "You miss 100% of the shots you don’t take."
    ];
    const authors = [
        "- Franklin D. Roosevelt",
        "- Eleanor Roosevelt",
        "- William Butler Yeats",
        "- Henry David Thoreau",
        "- Wayne Gretzky"
    ];
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quoteEl = document.getElementById("randomquote");
    const authorEl = document.getElementById("author");

    quoteEl.textContent = quotes[randomIndex];
    authorEl.textContent = authors[randomIndex];

    // Add fade effect
    
    quoteEl.classList.remove("fade");
    authorEl.classList.remove("fade");
    void quoteEl.offsetWidth ; // Trigger reflow
    void authorEl.offsetWidth; // Trigger reflow
    quoteEl.classList.add("fade");
    authorEl.classList.add("fade");

    // call the function to change background color
    getRandomColor();
}      
    // random background color
function getRandomColor() {
        const colors = [
            ["#99ccff" , "#6699ff"],["#f3e6d9ff", "#fcb794ff"],["#ccffcc", "#66ff99"], ["#f8cee3ff", "#f789aeff"],
            ["#ffff99", "#ffcc66"]
    ];
    
    const [color1, color2] = colors[Math.floor(Math.random() * colors.length)];

    document.querySelector('.quotebox').style.background = `linear-gradient(to right, ${color1}, ${color2})`;
}
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        randomQuoteGenerator();
    }
});
    