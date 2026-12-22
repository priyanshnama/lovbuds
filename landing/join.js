import { QUESTIONS, GENDERS } from "./questions.js";

// Address for deletion requests, shown under the consent box.
const CONTACT = "priyanshnama@gmail.com";

const $ = (id) => document.getElementById(id);
const form = $("form");
const next = $("next");
const skip = $("skip");

$("contact").textContent = CONTACT;
$("contact").href = `mailto:${CONTACT}`;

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

addChoices($("gender"), "gender", GENDERS, true);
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
  $("questions").append(section);
}

// Page 0 is the person's details, then one page per question, then consent.
const steps = [...form.querySelectorAll(".step")];
const last = steps.length - 1;
let current = 0;
let timer;

const isQuestion = (i) => i > 0 && i < last;
const chosen = () => steps[current].querySelector("input:checked");

function updateButtons() {
  next.textContent = current === last ? "Join the waitlist" : "Next";
  next.disabled = isQuestion(current) && !chosen();
  skip.hidden = !isQuestion(current);
}

function show(i) {
  clearTimeout(timer);
  current = i;
  steps.forEach((step, n) => (step.hidden = n !== i));
  $("failed").hidden = true;
  $("fill").style.width = `${(i / last) * 100}%`;
  const bar = $("fill").parentElement;
  bar.setAttribute("aria-valuemax", last);
  bar.setAttribute("aria-valuenow", i);
  $("count").textContent = isQuestion(i) ? `${i} of ${QUESTIONS.length}` : "";
  updateButtons();
  window.scrollTo(0, 0);
}

// Each check names the field, the test, and what to do if it fails.
const checks = [
  [0, "email", () => form.elements.email.value && form.elements.email.validity.valid, "Enter your email, like name@example.com."],
  [0, "age", () => form.elements.age.value && form.elements.age.validity.valid, () => (form.elements.age.value ? "Lovbuds is for people aged 18 to 30." : "Enter your age.")],
  [0, "gender", () => form.querySelector("[name=gender]:checked"), "Choose one."],
  [last, "consent", () => form.elements.consent.checked, "Tick the box to join."],
];

function valid(page) {
  let first;
  for (const [step, name, ok, message] of checks) {
    if (step !== page) continue;
    const passed = Boolean(ok());
    $(`${name}-error`).textContent = passed ? "" : typeof message === "function" ? message() : message;
    const input = form.querySelector(`[name=${name}]`);
    input.setAttribute("aria-invalid", String(!passed));
    if (!passed) first ??= input;
  }
  first?.focus();
  return !first;
}

function clearError(input) {
  const note = $(`${input.name}-error`);
  if (note) note.textContent = "";
  input.removeAttribute("aria-invalid");
}

// Each page gets a history entry, so the phone's back button goes back one page.
function forward() {
  if (!valid(current)) return;
  history.pushState({ step: current + 1 }, "");
  show(current + 1);
  steps[current].querySelector("h1, h2")?.focus({ preventScroll: true });
}

history.replaceState({ step: 0 }, "");
window.addEventListener("popstate", (event) => {
  if (!form.hidden) show(event.state?.step ?? 0);
});
$("back").addEventListener("click", () => {
  if (current === 0) location.href = "/";
  else history.back();
});
skip.addEventListener("click", () => {
  steps[current].querySelectorAll("input").forEach((input) => (input.checked = false));
  forward();
});

form.addEventListener("input", (event) => clearError(event.target));
form.addEventListener("change", updateButtons);

// Tapping an answer moves on by itself. Keyboard users press Next instead,
// because arrow keys change the selection while they are still choosing.
function advanceSoon() {
  clearTimeout(timer);
  timer = setTimeout(forward, 250);
}
form.addEventListener("click", (event) => {
  if (isQuestion(current) && event.target.matches("input[type=radio]") && event.detail !== 0) advanceSoon();
});
// A tap on the label text reaches the radio as a click with detail 0.
form.addEventListener("pointerup", (event) => {
  const label = event.target.closest(".step .choice");
  if (label && isQuestion(current) && !event.target.matches("input")) advanceSoon();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (current !== last) return forward();
  $("failed").hidden = true;
  if (!valid(last)) return;

  const data = Object.fromEntries(new FormData(form));
  data.consent = form.elements.consent.checked;
  next.disabled = true;
  $("sending").hidden = false;
  try {
    const response = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error);
    form.hidden = true;
    $("done").hidden = false;
    $("done").querySelector("h2").focus();
    window.scrollTo(0, 0);
  } catch (e) {
    $("failed").textContent = e.message && !(e instanceof TypeError)
      ? e.message
      : "That did not send. Check your connection and try again.";
    $("failed").hidden = false;
    next.disabled = false;
  }
  $("sending").hidden = true;
});

show(0);
