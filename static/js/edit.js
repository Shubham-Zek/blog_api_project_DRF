const editBlog = document.getElementById("edit-blog-form");

const title = document.getElementById("title");
const content = document.getElementById("content");
const image = document.getElementById("image");
const category = document.getElementById("category");
const currentImage = document.getElementById("current-image");

const blogID = location.pathname.at(-1);
const getApi = async () => {
  res = await fetch(`http://localhost:8000/blogs/${blogID}`);
  blog = await res.json();
  console.log(blog);
  title.value = blog.title;
  content.value = blog.content;
  category.value = blog.category;
  currentImage.src = blog.image;
};
getApi();

const token = sessionStorage.getItem("token");
console.log(token);

editBlog.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(editBlog);
  const image = document.getElementById("image");
  if (image.value === "") {
    formData.delete("image");
  }

  const response = await fetch(`http://localhost:8000/blogs/${blogID}/`, {
    method: "PATCH",
    headers: {
      Authorization: `token ${token}`,
    },
    body: formData,
  });
  console.log(response);
  const data = await response.json();
  console.log(data);
  location.href = "/dashboard";
});
