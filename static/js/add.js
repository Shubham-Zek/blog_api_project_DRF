const addBlogForm = document.getElementById("add-blog-form");

addBlogForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitter = e.submitter;
  const status = submitter.value;
  const formData = new FormData(addBlogForm);
  formData.append("status", status);
  if (status === "published") {
    const now = new Date().toISOString();
    formData.append("date", now);
  }
  const token = sessionStorage.getItem("token");
  const authorPK = sessionStorage.getItem("userPK");

  console.log(token);
  console.log(authorPK);
  formData.append("author", authorPK);
  for (let [key, value] of formData.entries()) {
    console.log(`${key}:`, value);
  }
  const response = await fetch("http://localhost:8000/blogs/", {
    method: "POST",
    headers: {
      Authorization: `token ${token}`,
    },
    body: formData,
  });
  console.log(response);
  const data = await response.json();
  console.log(data);
  location.href="/dashboard"
});
