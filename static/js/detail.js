const detail = document.getElementById("blog-detail"); 
const blogID = location.pathname.at(-1); // ? Getting blogID from url
const getApi = async () => {
  res = await fetch(`http://localhost:8000/blogs/${blogID}`);
  blog = await res.json();
  console.log(blog);
  const dateStr = blog.date;
  let displayDate = "";
  if (dateStr !== null) {
    displayDate = new Date(dateStr).toString().slice(4, 21);  // ? Converting date object to Human readable format
  }
  
//   ? Rendering
  detail.innerHTML = ` 
    <div class="col-lg-8 mt-4">
        <h6>
            ${blog.category.toUpperCase()} &nbsp; &ensp;
            <span class="text-secondary">${displayDate}</span>
        </h6>
        <h1 class="mt-4 text-start fw-bolder text-capitalize">${blog.title}</h1>
    </div>
    <div class="col-lg-10 mt-4">
        <img src="${blog.image}"
             alt="${blog.title}"
             class="w-100 rounded-5 mt-4"
             style="object-fit: cover">
    </div>
    <div class="col-lg-8 mt-4">
        <p>${blog.content}</p>
    </div>
    `;
};
getApi();
