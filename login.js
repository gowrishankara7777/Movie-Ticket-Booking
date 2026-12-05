document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const mobile = document.getElementById("mobile").value.trim();

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    const genderInput = document.querySelector('input[name="gender"]:checked');

    if (!genderInput) {
      alert("Please select your gender");
      return;
    }

    // Store mobile number and gender (gender is used for the Ladies Only rows)
    sessionStorage.setItem("mobileNumber", mobile);
    sessionStorage.setItem("gender", genderInput.value);

    // Navigate to OTP folder
    window.location.href = "otp/otp.html";
  });

function register(event) {
  event.preventDefault();
  alert("Registration page will be added later.");
}
