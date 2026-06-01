// GET ELEMENTS
const form = document.getElementById("contact-form");
const phoneInput = document.getElementById("phone");
const subjectInput = document.getElementById("subject");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");

// KEEP +255 FIXED
phoneInput.addEventListener("input", () => {
  if (!phoneInput.value.startsWith("+255 ")) {
    phoneInput.value = "+255 ";
  }

  let numbers = phoneInput.value.replace("+255 ", "");
  numbers = numbers.replace(/\D/g, "");

  phoneInput.value = "+255 " + numbers;

  checkFormValidity();
});

//  CHECK FORM VALIDITY
function checkFormValidity() {
  const phoneNumbers = phoneInput.value.replace("+255 ", "").trim();

  const isValid =
    nameInput.value.trim() !== "" &&
    emailInput.validity.valid &&
    (phoneNumbers.length === 0 || phoneNumbers.length === 9) &&
    subjectInput.value.trim() !== "" &&
    subjectInput.value.length <= 50 &&
    messageInput.value.trim() !== "";

  if (isValid) {
    submitBtn.disabled = false;
    submitBtn.classList.add("active");
  } else {
    submitBtn.disabled = true;
    submitBtn.classList.remove("active");
  }
}

// LISTEN FOR INPUT CHANGES
[nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
  input.addEventListener("input", checkFormValidity);
});

// FORM SUBMIT
form.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Message sent successfully!");

  form.reset();

  phoneInput.value = "+255 ";

  submitBtn.disabled = true;
  submitBtn.classList.remove("active");
});

//subject validation and counter
function validateSubject() {
  if (subjectInput.value.length > 50) {
    subjectInput.value = subjectInput.value.substring(0, 50);
  }

  const value = subjectInput.value;
  const count = value.length;
  subjectCounter.textContent = `${count}/50`;

  subjectCounter.classList.remove("warning", "danger");
  if (count >= 50) {
    subjectCounter.classList.add("danger");
  } else if (count >= 40) {
    subjectCounter.classList.add("warning");
  }

  if (value.trim() === "") {
    subjectError.textContent = "Subject is required";
    subjectInput.parentElement.classList.add("invalid");
    validity.subject = false;
  } else {
    subjectError.textContent = "";
    subjectInput.parentElement.classList.remove("invalid");
    validity.subject = true;
  }
}

//message validation and counter
function validateMessage() {
  const value = messageInput.value;
  const words = value.trim() === "" ? [] : value.trim().split(/\s+/);

  if (words.length > 500) {
    messageInput.value = words.slice(0, 500).join(" ");
  }

  const count = words.length;
  messageCounter.textContent = `${count}/500`;

  messageCounter.classList.remove("warning", "danger");
  if (count >= 500) {
    messageCounter.classList.add("danger");
  } else if (count >= 450) {
    messageCounter.classList.add("warning");
  }

  if (value.trim() === "") {
    messageError.textContent = "Message is required";
    messageInput.parentElement.classList.add("invalid");
    validity.message = false;
  } else if (count > 500) {
    messageError.textContent = "Message cannot exceed 500 words";
    messageInput.parentElement.classList.add("invalid");
    validity.message = false;
  } else {
    messageError.textContent = "";
    messageInput.parentElement.classList.remove("invalid");
    validity.message = true;
  }
}

// RUN ON LOAD TO SET INITIAL BUTTON STATE
checkFormValidity();
