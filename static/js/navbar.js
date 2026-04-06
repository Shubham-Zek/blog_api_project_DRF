const authenticated = document.getElementById("authenticated")
const notAuthenticated = document.getElementById("not-authenticated")

if (sessionStorage.getItem("token")){
    authenticated.classList.remove("d-none")
    notAuthenticated.classList.add("d-none")
}
else{
    authenticated.classList.add("d-none")
    notAuthenticated.classList.remove("d-none")
}

const logoutBtn= document.getElementById("logout-btn")
logoutBtn.addEventListener("click",()=>{
    sessionStorage.clear()
    location.href="/loginui"
})

