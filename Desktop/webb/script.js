const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const button = document.getElementById("new-quote");

button.addEventListener("click", async function () {
  quoteText.textContent = "Loading...";
  authorText.textContent = "";

  const quote = await getQuote();

  quoteText.textContent = quote.text;
  authorText.textContent = "- " + quote.author;
});