console.log("js connected");

const emailRegex = /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/;
const passwordRegex =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*])[A-Za-z\d!@#\$%\^&\*]{8,}$/;
let emailValidated = false;
let passwordValidated = false;
let confirmPasswordValidated = false;

const formValidated = () =>
  emailValidated && passwordValidated && confirmPasswordValidated;

const username = document.getElementById("username");


// ! Email Validation
const email = document.getElementById("email");
email.addEventListener("keyup", (e) => {
  //   console.log(emailRegex.test(email.value));
  if (emailRegex.test(email.value)) emailValidated = true;
  else emailValidated = false;
  const error = document.getElementById("email-error");
  error.className = "";
  if (emailValidated) {
    error.classList.add("alert", "alert-success", "mt-2");
    error.innerHTML = `Email is valid`;
  } else {
    error.classList.add("alert", "alert-danger", "mt-2");
    error.innerHTML = `Enter valid email`;
  }
});

// ! Password Validation
const password = document.getElementById("password");
password.addEventListener("keyup", (e) => {
  if (passwordRegex.test(password.value)) passwordValidated = true;
  else passwordValidated = false;
  if (confirmPassword.value === password.value) confirmPasswordValidated = true;
  else confirmPasswordValidated = false;
  const error = document.getElementById("password-error");
  error.className = "";
  if (passwordValidated) {
    error.innerHTML = `Password is valid`;
    error.classList.add("alert", "alert-success", "mt-2");
    return;
  }
  error.classList.add("alert", "alert-danger", "mt-2");
  if (!/^.{8,}$/.test(password.value))
    error.innerHTML = ` Minimum 8 characters `;
  else if (!/^(?=.*[A-Z]).+$/.test(password.value))
    error.innerHTML = ` At least 1 uppercase letter`;
  else if (!/^(?=.*\d).+$/.test(password.value))
    error.innerHTML = ` Atleast 1 number`;
  else if (!/^(?=.*[!@#\$%\^&\*]).+$/.test(password.value))
    error.innerHTML = ` Atleast 1 special chatracter`;
});

// ! Confirm Password Validation
const confirmPassword = document.getElementById("confirm-password");
confirmPassword.addEventListener("keyup", (e) => {
  if (confirmPassword.value === password.value) confirmPasswordValidated = true;
  else confirmPasswordValidated = false;
  const error = document.getElementById("confirm-error");
  error.className = "";
  if (password.value.length === 0) {
    error.classList.add("alert", "alert-danger", "mt-2");
    error.innerHTML = `Enter password first`;
  } else if (confirmPasswordValidated) {
    error.classList.add("alert", "alert-success", "mt-2");
    error.innerHTML = `Password confirmed`;
  } else {
    error.classList.add("alert", "alert-danger", "mt-2");
    error.innerHTML = `Password does not match`;
  }
});

const submitBtn = document.getElementById("submit-btn");
const signupForm = document.getElementById("signup-form");
signupForm.addEventListener("keyup", (e) => {
  if (formValidated()) submitBtn.disabled = false;
  else submitBtn.disabled = true;
});
