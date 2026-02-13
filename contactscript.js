document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".contact-form");
  const successMsg = document.getElementById("success-msg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // get form values
    const name = form.querySelector("input[type='text']").value;
    const phone = form.querySelector("input[type='tel']").value;
    const service = form.querySelector("select").value;
    const details = form.querySelector("textarea").value;

    // save to firebase
    database.ref("bookings").push({
      name,
      phone,
      service,
      details,
      time: new Date().toString()
    })
    .then(() => {
      // show success message
      successMsg.style.display = "block";

      // hide message after 4 seconds
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 4000);

      // reset form
      form.reset();
    })
    .catch((error) => {
      console.error("Error writing to Firebase:", error);
      alert("There was an error submitting your booking. Please try again.");
    });
  });
});