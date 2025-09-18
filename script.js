function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;
  addMessage("user", text);
  input.value = "";

  if (text.toLowerCase().includes("predict")) {
    toggleForm(true);
    addMessage("bot", "Please fill in your soil and crop details in the form.");
  } else if (text.toLowerCase().includes("tip")) {
    addMessage("bot", "💡 Tip: Balanced NPK fertilizer helps most crops!");
  } else {
    addMessage("bot", "I can predict yield or give tips. Type 'predict' or 'tip'.");
  }
}

function addMessage(sender, text) {
  const box = document.getElementById("chatbox");
  const msg = document.createElement("div");
  msg.className = sender + " message";
  msg.innerText = text;
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}

function toggleForm(forceShow) {
  const form = document.getElementById("fieldForm");
  form.classList.toggle("hidden", !forceShow && !form.classList.contains("hidden"));
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("hidden");
}

function predict() {
  const soil = document.getElementById("soilType").value;
  const ph = parseFloat(document.getElementById("ph").value);
  const moisture = parseFloat(document.getElementById("moisture").value);
  const crop = document.getElementById("crop").value;
  const area = parseFloat(document.getElementById("area").value);
  const temp = parseFloat(document.getElementById("temp").value);
  const rainfall = parseFloat(document.getElementById("rainfall").value);
  const fertilizer = document.getElementById("fertilizer").value;

  // Simple mock formula
  const yieldEstimate = Math.round(
    2000 + (ph - 6.5) * 80 + (moisture - 50) * 12 + area * 60 + (rainfall / 10) + (temp - 25) * 30
  );

  const prediction = `🌾 Predicted yield for ${crop} on ${area} ha: ~${yieldEstimate} kg\n🧪 Soil: ${soil}, pH: ${ph}, Moisture: ${moisture}%\n🌦 Temp: ${temp}°C, Rainfall: ${rainfall}mm\n💊 Fertilizer: ${fertilizer}`;

  addMessage("bot", prediction);
  addHistory(crop, yieldEstimate, area);
  toggleForm(false);
}

function addHistory(crop, yieldEstimate, area) {
  const history = document.getElementById("history");
  const item = document.createElement("li");
  item.innerText = `${crop} (${area} ha): ${yieldEstimate} kg`;
  history.appendChild(item);
}
