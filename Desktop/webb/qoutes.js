const fallbackQuotes = [
  { text: "Practice makes perfect.", author: "Proverb" },{ text: "Well begun is half done.", author: "Aristotle" },
  { text: "Arise, awake, and stop not till the goal is reached.", author: "Swami Vivekananda" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
  { text: "Nothing great was ever achieved without enthusiasm.", author: "Ralph Waldo Emerson" },
  { text: "Genius is one percent inspiration and ninety-nine percent perspiration.", author: "Thomas Edison" },
  { text: "Slow and steady wins the race.", author: "Aesop" },
  { text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { text: "Practice makes perfect.", author: "Proverb" },
  { text: "Where there is a will, there is a way.", author: "Proverb" }
];
function getRandomFallback() {
  const index = Math.floor(Math.random() * fallbackQuotes.length);
  return fallbackQuotes[index];
}

/*async function getQuote() {
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) throw new Error("Bad response");
    const data = await response.json();
    return { text: data.quote, author: data.author };
  } catch (error) {
       console.log("Could not fetch a quote, using a backup.", error);
    return getRandomFallback();
  }
}


getQuote().then(q => console.log(q));*/