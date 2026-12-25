const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Never give up on your dreams.",
        author: "Unknown"
    },
    {
        text: "Success is the sum of small efforts.",
        author: "Robert Collier"
    },
    {
        text: "Every day is a new beginning.",
        author: "Unknown"
    },
    {
        text: "Be yourself; everyone else is already taken.",
        author: "Oscar Wilde"
    },
    {
        text: "Great things take time.",
        author: "Unknown"
    }
];

let previousIndex = -1;

function newQuote() {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === previousIndex);

    previousIndex = randomIndex;

    document.getElementById("quote").textContent =
        '"' + quotes[randomIndex].text + '"';

    document.getElementById("author").textContent =
        "— " + quotes[randomIndex].author;
}

// Display a quote when the app opens
newQuote();