const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(loginForm);

  try {
    const response = await fetch("http://localhost:8000/login/", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      const { token, user, userPK } = await response.json();
      console.log(token);
      console.log(user);
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("user", user);
      sessionStorage.setItem("userPK", userPK);
    } else {
      console.error("Server error:", response.statusText);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
  location.href = "/dashboard";
});
