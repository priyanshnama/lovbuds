import { QUESTIONS, GENDERS } from "./questions.js";

// Address for deletion requests, shown under the consent box.
const CONTACT = "priyanshnama@gmail.com";

const form = document.getElementById("form");
const error = document.getElementById("error");
const button = form.querySelector("button");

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
QUESTIONS.forEach((q, i) => {
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = `${i + 1}. ${q.text}`;
  fieldset.append(legend);
  addChoices(fieldset, q.id, q.options);
  document.getElementById("questions").append(fieldset);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  error.textContent = "";
  if (!form.reportValidity()) return;

  const data = Object.fromEntries(new FormData(form));
  data.consent = form.elements.consent.checked;
  button.disabled = true;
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
    button.disabled = false;
  }
});
