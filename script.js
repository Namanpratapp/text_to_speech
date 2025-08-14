const speakBtn = document.getElementById("speak-btn");
const textInput = document.getElementById("text-input");
const voiceSelect = document.getElementById("voiceSelect");
const rate = document.getElementById("rate");
const pitch = document.getElementById("pitch");
const darkToggle = document.getElementById("darkToggle");

// available voices
function populateVoices() {
  const voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = "";
  voices.forEach((voice, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}
window.speechSynthesis.onvoiceschanged = () => {
  const voices = speechSynthesis.getVoices();
  voices.forEach((voice, index) => {
    console.log(`${index}: ${voice.name} (${voice.lang})`);
  });
};

speechSynthesis.onvoiceschanged = populateVoices;
window.onload = () => {
  populateVoices();
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
    darkToggle.checked = true;
  }
};

// Speak function
speakBtn.addEventListener("click", () => {
  const text = textInput.value.trim();
  if (!text) return;

  const utterance = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  utterance.voice = voices[voiceSelect.value] || voices[0];
  utterance.rate = rate.value;
  utterance.pitch = pitch.value;
  speechSynthesis.speak(utterance);
});

// Toggle dark mode
darkToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});
