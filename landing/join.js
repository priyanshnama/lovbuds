import { QUESTIONS, GENDERS } from "./questions.js";

// Address for deletion requests, shown under the consent box.
const CONTACT = "priyanshnama@gmail.com";

const form = document.getElementById("form");
const error = document.getElementById("error");
const next = document.getElementById("next");
const back = document.getElementById("back");

const contact = document.getElementById("contact");
contact.textContent = CONTACT;
contact.href = `mailto:${CONTACT}`;

function addChoices(fieldset, name, options, required = false) {
  for (const option of options) {
    const label = document.createElement("label");
    label.className = "choice";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = name;
    input.value = option;
    input.required = required;
    const text = document.createElement("span");
    text.textContent = option;
    label.append(input, text);
    fieldset.append(label);
  }
}

addChoices(document.getElementById("gender"), "gender", GENDERS, true);
for (const q of QUESTIONS) {
  const section = document.createElement("section");
  section.className = "step";
  section.hidden = true;
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  const heading = document.createElement("h2");
  heading.tabIndex = -1;
  heading.textContent = q.text;
  legend.append(heading);
  fieldset.append(legend);
  addChoices(fieldset, q.id, q.options);
  section.append(fieldset);
  document.getElementById("questions").append(section);
}

// Page 0 is the person's details, then one page per question, then consent.
const steps = [...form.querySelectorAll(".step")];
const last = steps.length - 1;
let current = 0;
let timer;

const isQuestion = (i) => i > 0 && i < last;

function updateButton() {
  if (current === last) next.textContent = "Join the waitlist";
  else if (isQuestion(current) && !steps[current].querySelector("input:checked")) next.textContent = "Skip";
  else next.textContent = "Continue";
}

function show(i) {
  clearTimeout(timer);
  current = i;
  steps.forEach((step, n) => (step.hidden = n !== i));
  back.hidden = i === 0;
  error.textContent = "";
  document.getElementById("bar").style.width = `${(i / last) * 100}%`;
  document.getElementById("count").textContent = isQuestion(i) ? `Question ${i} of ${QUESTIONS.length}` : "";
  updateButton();
  window.scrollTo(0, 0);
}

function valid(step) {
  return [...step.querySelectorAll("input")].every((input) => input.reportValidity());
}

// Each page gets a history entry, so the phone's back button goes back one page.
function forward() {
  if (!valid(steps[current])) return;
  history.pushState({ step: current + 1 }, "");
  show(current + 1);
  steps[current].querySelector("h1, h2")?.focus({ preventScroll: true });
}

history.replaceState({ step: 0 }, "");
window.addEventListener("popstate", (event) => {
  if (!form.hidden) show(event.state?.step ?? 0);
});
back.addEventListener("click", () => history.back());

form.addEventListener("change", updateButton);

// Tapping an answer moves on by itself. Keyboard users press Continue instead,
// because arrow keys change the selection while they are still choosing.
form.addEventListener("click", (event) => {
  if (!isQuestion(current) || !event.target.matches("input[type=radio]") || event.detail === 0) return;
  clearTimeout(timer);
  timer = setTimeout(forward, 250);
});

// A tap on the label text reaches the radio as a click with detail 0.
form.addEventListener("pointerup", (event) => {
  const label = event.target.closest(".step .choice");
  if (!label || !isQuestion(current) || event.target.matches("input")) return;
  clearTimeout(timer);
  timer = setTimeout(forward, 250);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (current !== last) return forward();
  error.textContent = "";
  if (!valid(steps[last])) return;

  const data = Object.fromEntries(new FormData(form));
  data.consent = form.elements.consent.checked;
  next.disabled = true;
  try {
    const response = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error);
    form.hidden = true;
    document.getElementById("done").hidden = false;
    window.scrollTo(0, 0);
  } catch (e) {
    error.textContent = e.message && !(e instanceof TypeError)
      ? e.message
      : "Something went wrong. Please try again.";
    next.disabled = false;
  }
});

show(0);
