const PASSWORD = "luma123"; // 🔐 Change your password here

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const message = document.getElementById("loginMessage");

  if (input === PASSWORD) {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("viewer").classList.remove("hidden");
  } else {
    message.textContent = "❌ Incorrect password!";
    message.style.color = "red";
  }
}

async function fetchCode() {
  const url = document.getElementById("fileUrl").value.trim();
  const codeDisplay = document.getElementById("codeDisplay").querySelector("code");
  codeDisplay.textContent = "Fetching code...";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    codeDisplay.textContent = text;
  } catch (err) {
    codeDisplay.textContent = "⚠️ Unable to fetch code: " + err.message;
  }
}