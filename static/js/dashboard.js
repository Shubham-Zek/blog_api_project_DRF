const title = document.getElementById("title");
const userBlogsList = document.getElementById("user-blogs");

const author = sessionStorage.getItem("user");
title.innerHTML = `${author}'s blogs`;

const setBlogs = async (e) => {
  const res = await fetch(`http://localhost:8000/blogs/?author=${author}`);
  const blogs = await res.json();
  console.log(blogs);

  let htmlContent = "";
  blogs.forEach((blog) => {
    const dateStr = blog.date;
    let displayDate = "";
    if (dateStr !== null) {
      displayDate = new Date(dateStr).toString().slice(4, 21);
    }
    let category = "";
    if (blog.category) {
      category = blog.category.toUpperCase();
    }
    htmlContent += `
            <div class=" col-md-5 col-lg-4 mb-4 p- justify-content-between">
                <div class="col-11">
                    <img src="${blog.image}" class="card-img-top rounded-4 mb-3" style="object-fit: scale-down">
                    <p class="fw-bold">${category} &ensp;<span class="text-secondary">${displayDate}</span></p>
                    <h2 class="fw-bold">${blog.title}</h2>
                    <p>${blog.content.substring(0, 120)}...</p>
                    <a href="/blog/${blog.id}" class="fw-bold fs-5" style="color: #7b4fe3">Read More...</a>
                    <div>
                        <a href="/edit/${blog.id}"
                            role="button"
                            class="text-decoration-none">
                            <img src="http://localhost:8000/media/static/edit-button.png"
                                    alt="edit"
                                    style="width: 1.5rem">
                        </a>
                        <a class="delete-blog text-decoration-none"
                            role="button"
                            data-id="${blog.id}">
                            <img src="http://localhost:8000/media/static/delete-button.png"
                                    alt="delete"
                                    style="width: 1.5rem">
                        </a>
                    </div>
                </div>
            </div>`;
  });
  userBlogsList.innerHTML = htmlContent;
  const deletebtn = document.querySelectorAll(".delete-blog");
  deletebtn.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      console.log("clicker");
      confirmation = confirm("Are you sure you want to delete this blog?");
      if (confirmation) {
        console.log(btn.dataset.id);
        const token = sessionStorage.getItem("token");

        fetch(`http://localhost:8000/blogs/${btn.dataset.id}/`, {
          method: "DELETE",
          headers: {
            Authorization: `token ${token}`,
          },
        });
        location.reload()
      }
    });
  });
};
setBlogs();
