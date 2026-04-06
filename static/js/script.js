const featured = document.getElementById("featured");
const getApi = async () => {
  res = await fetch("http://localhost:8000/blogs/");
  blogs = await res.json();
  featured.innerHTML = `<div class=" featured-container w-100 d-flex flex-column align-items-center">
        <div class="col-11 d-flex flex-row py-5 text-white">
            <div class="col-7 d-flex flex-column pe-5 pt-3">
                <h4 class="col-11 mb-3">Featured Blog</h4>
                <h2 class="title mt-3 fw-bold">${blogs[0].title}</h2>
                <p>${blogs[0].content.substring(0,200)}...</p>
                <a href="/blog/${blogs[0].id}"
                   class="btn btn-primary align-self-start">Read More</a>
            </div>
            <div class="col-5">
                <img src="${blogs[0].image}"
                     class="card-img-top rounded-4"
                     alt="${blogs[0].title}"
                     style="object-fit: scale-down">
            </div>
        </div>
    </div>`;
  blogs.reverse();
  const blogList = document.getElementById("blog-list");
  let htmlContent = `<h2 class='w-100 fs-1 fw-bold text-start my-4'>All Blogs</h2>`;
  blogs.forEach((blog, index) => {
    const dateStr = blog.date;
    let displayDate = "";
    if (dateStr !== null) {
      displayDate = new Date(dateStr).toString().slice(4, 21);
    }
    let category = "";
    if (blog.category) {
      category = blog.category.toUpperCase();
    }
    if (index === 0) {
      htmlContent += `
                    <div class="col-12 d-flex mb-5">
                        <div class="col-7">
                            <img src="${blog.image}" class="card-img-top rounded-4" style="object-fit: scale-down">
                        </div>
                        <div class="col-5 d-flex flex-column justify-content-center px-5 pt-3">
                            <p class="fw-bold">
                            ${category} 
                            &ensp;
                            <span class="text-secondary">${displayDate}</span></p>
                            <h2 class="fw-bold">${blog.title}</h2>
                            <p>${blog.content.substring(0, 170)}...</p>
                            <a href="/blog/${blog.id}" class="btn btn-outline-primary align-self-start">Read More</a>
                        </div>
                    </div>`;
    } else {
      htmlContent += `
                    <div class="col-md-5 col-lg-4 mb-4 p- justify-content-between">
                        <div class="col-11">
                            <img src="${blog.image}" class="card-img-top rounded-4 mb-3" style="object-fit: scale-down">
                            <p class="fw-bold">${category} &ensp;<span class="text-secondary">${displayDate}</span></p>
                            <h2 class="fw-bold">${blog.title}</h2>
                            <p>${blog.content.substring(0, 120)}...</p>
                            <a href="/blog/${blog.id}" class="fw-bold fs-5" style="color: #7b4fe3">Read More...</a>
                        </div>
                    </div>`;
    }
  });

  blogList.innerHTML = htmlContent;
};

getApi();
