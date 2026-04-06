const deletebtn = document.querySelectorAll(".delete-blog");
deletebtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    console.log("clicker")
    confirmation = confirm("Are you sure you want to delete this blog?");
    if (confirmation) window.location.href = `/delete/${btn.dataset.id}`;
  });
});
