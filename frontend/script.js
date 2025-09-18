const chat = document.getElementById("chat");
const answerInput = document.getElementById("answerInput");
const submitBtn = document.getElementById("submitBtn");

let currentRiddle = {};
let conversationActive = false;

// Helper to append message
function appendMessage(message, sender = "agent") {
  const div = document.createElement("div");
  div.textContent = message;
  div.style.margin = "5px 0";
  div.style.color = sender === "agent" ? "#4caf50" : "#fff";
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

// Fetch new riddle
async function fetchRiddle() {
  try {
    const res = await fetch("http://localhost:5000/riddle");
    const data = await res.json();
    currentRiddle = data;
    appendMessage(`Riddle: ${data.riddle}`);
    conversationActive = true;
  } catch (err) {
    appendMessage("Failed to fetch riddle. Try again later.");
  }
}

// Check answer
async function checkAnswer() {
  const userAnswer = answerInput.value.trim();
  if (!userAnswer) return;

  appendMessage(`You: ${userAnswer}`, "user");

  try {
    const res = await fetch("http://localhost:5000/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        riddle: currentRiddle.riddle,
        correctAnswer: currentRiddle.answer,
        userAnswer
      })
    });

    const data = await res.json();
    appendMessage(data.reply);

    answerInput.value = "";

    // Ask if user wants another riddle
    setTimeout(() => {
      appendMessage("Do you want another riddle? (yes/no)");
    }, 500);
  } catch (err) {
    appendMessage("Error checking answer. Try again.");
  }
}

submitBtn.addEventListener("click", async () => {
  const text = answerInput.value.trim().toLowerCase();
  if (!conversationActive) return;

  if (text === "yes") {
    fetchRiddle();
  } else if (text === "no") {
    appendMessage("Goodbye! Hope you enjoyed the riddles.");
    conversationActive = false;
  } else {
    await checkAnswer();
  }
});

// Start first riddle
fetchRiddle();
