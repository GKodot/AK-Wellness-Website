document.addEventListener("DOMContentLoaded", () => {
  const form1 = document.querySelector("#form-step1");
  const form2 = document.querySelector("#form-step2");

  // -------------------------
  // FORM 1 VALIDATION & SAVE DATA
  // -------------------------
  if (form1) {
    form1.addEventListener("submit", function (e) {
      e.preventDefault();

      // Καθαρισμός προηγούμενων errors
      document.querySelectorAll(".error-message").forEach((el) => el.remove());
      document
        .querySelectorAll(".error")
        .forEach((el) => el.classList.remove("error"));

      let valid = true;

      function showError(inputId, message) {
        const input = document.getElementById(inputId);
        input.classList.add("error");
        const error = document.createElement("div");
        error.className = "error-message";
        error.innerText = message;
        input.parentNode.appendChild(error);
        valid = false;
      }

      // Συλλογή τιμών
      const firstname = document.getElementById("firstname").value.trim();
      const lastname = document.getElementById("lastname").value.trim();
      const age = document.getElementById("age").value.trim();
      const height = document.getElementById("height").value.trim();
      const weight = document.getElementById("weight").value.trim();
      const email = document.getElementById("email").value.trim();
      const conditions = document.getElementById("conditions").value.trim();
      const apoxi = document.getElementById("apoxi").checked ? "yes" : "no";
      const smoking = document.getElementById("smoking").checked ? "yes" : "no";
      const time = document.getElementById("time").value;

      // Validation
      if (!firstname) showError("firstname", "Το Όνομα είναι υποχρεωτικό.");
      if (!lastname) showError("lastname", "Το Επίθετο είναι υποχρεωτικό.");
      if (!age || age <= 0) showError("age", "Δώστε έγκυρη ηλικία.");
      if (!height || height <= 0) showError("height", "Δώστε έγκυρο ύψος.");
      if (!weight || weight <= 0) showError("weight", "Δώστε έγκυρο βάρος.");
      if (!email) showError("email", "Το Email είναι υποχρεωτικό.");
      if (!time) showError("time", "Επιλέξτε χρόνο άσκησης.");

      if (valid) {
        // Αποθηκεύουμε τα δεδομένα της πρώτης φόρμας
        const form1Data = {
          firstname,
          lastname,
          age,
          height,
          weight,
          email,
          conditions,
          apoxi,
          smoking,
          time,
        };

        localStorage.setItem("form1Data", JSON.stringify(form1Data));

        // Προχωράμε στη δεύτερη φόρμα
        window.location.href = "form-step2.html";
      }
    });
  }

  // -------------------------
  // FORM 2 SUBMIT & SEND EMAIL
  // -------------------------
  if (form2) {
    form2.addEventListener("submit", function (e) {
      e.preventDefault();

      // Παίρνουμε τα δεδομένα της πρώτης φόρμας
      const form1Data = JSON.parse(localStorage.getItem("form1Data") || "{}");

      // Παίρνουμε τα checked goals
      const checkedGoals = Array.from(
        document.querySelectorAll('#form-step2 input[name="goal"]:checked')
      ).map((cb) => cb.value);

      // Ενοποίηση όλων των δεδομένων
      const allData = {
        ...form1Data,
        goals: checkedGoals.join(", "), // string για email
      };

      // Αποστολή email
      emailjs
        .send(
          "service_u8g0qui",
          "template_ozoybxm",
          allData,
          "Z3ddTvB8rRkICftXg"
        )
        .then(
          () => {
            localStorage.removeItem("form1Data"); // καθαρίζουμε μετά την αποστολή
            localStorage.setItem(
              "formSuccess",
              "Στάλθηκαν τα δεδομένα σας με επιτυχία!"
            );
            window.location.href = "services.html";
          },
          (err) => {
            alert("Σφάλμα αποστολής: " + JSON.stringify(err));
          }
        );
    });
  }

  // -------------------------
  // SUCCESS MESSAGE ON HOMEPAGE
  // -------------------------
  const msg = localStorage.getItem("formSuccess");
  if (msg) {
    const div = document.createElement("div");
    div.className = "success-message";
    div.innerText = msg;
    document.body.prepend(div);

    localStorage.removeItem("formSuccess");

    setTimeout(() => {
      div.remove();
    }, 5000);
  }
});
