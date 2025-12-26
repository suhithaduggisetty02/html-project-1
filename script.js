
function goToRegister() {
    document.getElementById("register")
        .scrollIntoView({ behavior: "smooth" });
}
function registerUser(event) {
    event.preventDefault(); // stop page refresh

    const msg = document.getElementById("msg");
    msg.innerText = "✅ Registration Successful!";
    msg.style.color = "green";

    // Redirect to webinars page after 2 seconds
    setTimeout(function () {
        window.location.href = "webinars.html";
    }, 2000);
}