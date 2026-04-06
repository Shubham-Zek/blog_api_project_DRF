// const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(signupForm);

  const response = await fetch("http://localhost:8000/signup/", {
    method: "POST",
    body: formData,
  });

  const { token, user, userPK, message } = await response.json();
  console.log(token);
  console.log(user);
  console.log(userPK);
  console.log(message);

  location.href = "/loginui";
});
