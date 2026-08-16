// Student Council Creative Lab
// Beginner tip: change ONE thing, refresh the page, and see what happened.

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const challenges = [
  "Change the main headline to something only you would say.",
  "Add a fifth poll choice and give it an emoji.",
  "Make a button that says 'Emergency Dance Party'.",
  "Change the Website Lab background to your favorite color.",
  "Add a new section called 'Things I Want To Fix At School'.",
  "Find every ⭐ in index.html and replace it with another emoji.",
  "Create a theme named after your favorite snack.",
  "Make the countdown title turn into an emoji when the event arrives.",
  "Ask an AI to explain one function in script.js like you're 12.",
  "Break one thing on purpose, then use Git history to fix it."
];

// ---------- Profile ----------
const profile = JSON.parse(localStorage.getItem("councilProfile") || "{}");
$("#displayName").value = profile.name || "";
$("#motto").value = profile.motto || "";
$("#profileName").textContent = profile.name || "Future Leader";
$("#profileMotto").textContent = profile.motto || "Make school better, one idea at a time.";

$("#saveProfile").addEventListener("click", () => {
  const name = $("#displayName").value.trim() || "Future Leader";
  const motto = $("#motto").value.trim() || "Make school better, one idea at a time.";
  localStorage.setItem("councilProfile", JSON.stringify({ name, motto }));
  $("#profileName").textContent = name;
  $("#profileMotto").textContent = motto;
  celebrate();
});

// ---------- Theme ----------
const savedTheme = localStorage.getItem("councilTheme") || "berry";
document.body.dataset.theme = savedTheme;

$$('.theme-button').forEach((button) => {
  button.addEventListener('click', () => {
    const theme = button.dataset.theme;
    document.body.dataset.theme = theme;
    localStorage.setItem("councilTheme", theme);
  });
});

// ---------- Random challenge ----------
$("#surpriseBtn").addEventListener("click", () => {
  const challenge = challenges[Math.floor(Math.random() * challenges.length)];
  $("#challengeText").textContent = `🎯 ${challenge}`;
});

// ---------- Idea board ----------
let ideas = JSON.parse(localStorage.getItem("councilIdeas") || "[]");

function saveIdeas() {
  localStorage.setItem("councilIdeas", JSON.stringify(ideas));
}

function renderIdeas() {
  const list = $("#ideaList");
  list.innerHTML = "";

  if (ideas.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No ideas yet. Add the first one 👆";
    list.appendChild(empty);
    return;
  }

  ideas.forEach((idea, index) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = idea;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "remove";
    remove.setAttribute("aria-label", `Remove idea: ${idea}`);
    remove.addEventListener("click", () => {
      ideas.splice(index, 1);
      saveIdeas();
      renderIdeas();
    });

    li.append(text, remove);
    list.appendChild(li);
  });
}

$("#ideaForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#ideaInput");
  const idea = input.value.trim();
  if (!idea) return;
  ideas.push(idea);
  input.value = "";
  saveIdeas();
  renderIdeas();
});
renderIdeas();

// ---------- Poll ----------
let votes = JSON.parse(localStorage.getItem("councilPoll") || "{}");

function renderPoll() {
  $$(".poll-option").forEach((button) => {
    const choice = button.dataset.choice;
    button.querySelector("strong").textContent = votes[choice] || 0;
  });
}

$$(".poll-option").forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.choice;
    votes[choice] = (votes[choice] || 0) + 1;
    localStorage.setItem("councilPoll", JSON.stringify(votes));
    $("#pollMessage").textContent = `You voted for ${choice}. This is only a demo on this device.`;
    renderPoll();
  });
});

$("#resetPoll").addEventListener("click", () => {
  votes = {};
  localStorage.removeItem("councilPoll");
  $("#pollMessage").textContent = "Poll reset. Try changing the choices in index.html next.";
  renderPoll();
});
renderPoll();

// ---------- Website Lab ----------
const starterHTML = $("#htmlEditor").value;
const starterCSS = $("#cssEditor").value;

function updatePreview() {
  const html = $("#htmlEditor").value;
  const css = $("#cssEditor").value;
  $("#previewFrame").srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`;
}

$("#previewBtn").addEventListener("click", updatePreview);
$("#resetLab").addEventListener("click", () => {
  $("#htmlEditor").value = starterHTML;
  $("#cssEditor").value = starterCSS;
  updatePreview();
});
updatePreview();

// ---------- Event countdown ----------
const savedEvent = JSON.parse(localStorage.getItem("councilEvent") || "{}");
$("#eventName").value = savedEvent.name || "";
$("#eventDate").value = savedEvent.date || "";

function renderCountdown() {
  const name = $("#eventName").value.trim();
  const dateText = $("#eventDate").value;

  if (!dateText) {
    $("#eventLabel").textContent = "Pick an event above";
    $("#daysLeft").textContent = "—";
    return;
  }

  const target = new Date(`${dateText}T00:00:00`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const days = Math.ceil((target - now) / 86400000);

  $("#eventLabel").textContent = name || "Your event";
  $("#daysLeft").textContent = Math.max(days, 0);
  if (days < 0) $("#eventLabel").textContent = `${name || "That event"} already happened — pick the next adventure!`;
}

$("#saveEvent").addEventListener("click", () => {
  const data = { name: $("#eventName").value.trim(), date: $("#eventDate").value };
  localStorage.setItem("councilEvent", JSON.stringify(data));
  renderCountdown();
});
renderCountdown();

// ---------- Celebration ----------
function celebrate() {
  const layer = $("#confettiLayer");
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 240}px`);
    piece.style.animationDelay = `${Math.random() * 0.3}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 2200);
  }
}
