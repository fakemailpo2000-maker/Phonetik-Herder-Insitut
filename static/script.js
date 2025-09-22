let mediaRecorder;
let chunks = [];
let currentButton;
let timerInterval;

document.addEventListener("DOMContentLoaded", () => {
  const usernameInput = document.getElementById("username");
  usernameInput.addEventListener("input", () => {
    const buttons = document.querySelectorAll("button");
    buttons.forEach(btn => {
      btn.disabled = usernameInput.value.trim() === "";
    });
  });
});

async function startRecording(word) {
  const username = document.getElementById("username").value.trim();
  if (!username) {
    alert("Bitte geben Sie Ihren Namen ein!");
    return;
  }

  const row = event.target.parentElement;
  const button = row.querySelector("button");
  const timerSpan = row.querySelector(".timer");
  const statusSpan = row.querySelector(".status");

  // Deaktiviere alle Buttons während Aufnahme
  document.querySelectorAll("button").forEach(btn => btn.disabled = true);

  // Timer starten (3 Sekunden)
  let timeLeft = 3;
  timerSpan.textContent = ` Aufnahme läuft: ${timeLeft}s`;
  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      timerSpan.textContent = ` Aufnahme läuft: ${timeLeft}s`;
    } else {
      clearInterval(timerInterval);
      timerSpan.textContent = "";
    }
  }, 1000);

  // Mikrofon starten
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaRecorder = new MediaRecorder(stream);

  chunks = [];
  mediaRecorder.ondataavailable = e => chunks.push(e.data);

  mediaRecorder.onstop = async () => {
    const blob = new Blob(chunks, { type: "audio/webm" });
    const formData = new FormData();
    formData.append("audio", blob, "recording.webm");
    formData.append("username", username);
    formData.append("word", word);

    await fetch("/upload", { method: "POST", body: formData });

    statusSpan.textContent = "✔ Gespeichert";

    // Buttons wieder aktivieren (außer wenn kein Name)
    document.querySelectorAll("button").forEach(btn => {
      btn.disabled = username === "" ? true : false;
    });
  };

  mediaRecorder.start();

  // Stop nach 3 Sekunden
  setTimeout(() => mediaRecorder.stop(), 3000);
}
