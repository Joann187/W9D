
// Initialize an array containing 10 tweet objects
let tweets = [
    {
        tweet: "I love learning JavaScript!",
        username: "Anna",
        created_at: "12-01-2026",
        age: 22
    },
    {
        tweet: "Today is a beautiful day!",
        username: "James",
        created_at: "12-02-2026",
        age: 16
    },
    {
        tweet: "Working on my website.",
        username: "Sarah",
        created_at: "12-03-2026",
        age: 25
    },
    {
        tweet: "I enjoy playing video games.",
        username: "Michael",
        created_at: "12-04-2026",
        age: 15
    },
    {
        tweet: "Learning something new every day.",
        username: "Emily",
        created_at: "12-05-2026",
        age: 18
    },
    {
        tweet: "I finished my homework!",
        username: "Daniel",
        created_at: "12-06-2026",
        age: 14
    },
    {
        tweet: "Coffee makes my morning better.",
        username: "Jessica",
        created_at: "12-07-2026",
        age: 30
    },
    {
        tweet: "Excited for the weekend!",
        username: "David",
        created_at: "12-08-2026",
        age: 17
    },
    {
        tweet: "Coding is fun!",
        username: "Maria",
        created_at: "12-09-2026",
        age: 21
    },
    {
        tweet: "I love listening to music.",
        username: "Kevin",
        created_at: "12-10-2026",
        age: 13
    }
];

// Pause the program for debugging
debugger;

// Display tweets from users who are at least 18
console.log("=== USERS 18 AND OLDER ===");

// Initialize the counter for the while loop
let i = 0;

// Loop through all tweet objects
while (i < tweets.length) {

    // Check if the user's age is at least 18
    if (tweets[i].age >= 18) {
        console.log(tweets[i].tweet);
        console.log(tweets[i].username);
        console.log(tweets[i].created_at);
    }

    // Increase the counter
    i++;
}

// Display tweets from users who are under 18
console.log("=== USERS UNDER 18 ===");

// Use a for loop to iterate through the array
for (let j = 0; j < tweets.length; j++) {

    // Check if the user's age is under 18
    if (tweets[j].age < 18) {
        console.log(tweets[j].tweet);
        console.log(tweets[j].username);
        console.log(tweets[j].created_at);
    }
}
