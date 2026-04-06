const passwordInputs = document.querySelectorAll(".password-input");

function togglePassword(e) {
  const hide = document.getElementById("password-hidden");
  const show = document.getElementById("password-shown");
  passwordInputs.forEach((password) => {
    if (password.type === "password") {
      password.type = "text";
    } else {
      password.type = "password";
    }
  });
  hide.classList.toggle("d-none");
  show.classList.toggle("d-none");
}
