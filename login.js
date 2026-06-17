let selectedRole = "user";

/* ================= ROLE SWITCH ================= */
const buttons = document.querySelectorAll(".role-btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        // remove active class
        buttons.forEach(b => b.classList.remove("active"));

        // add active class
        btn.classList.add("active");

        // set selected role
        selectedRole = btn.dataset.role;
    });
});


/* ================= LOGIN SUBMIT ================= */
document.getElementById("loginForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();


    /* ================= ADMIN LOGIN ================= */
    if (selectedRole === "admin") {

        const adminEmail = "admin@carpredictai.com";
        const adminPassword = "admin123";

        if (email === adminEmail && password === adminPassword) {

            alert("Admin Login Successful 🔐");

            // redirect admin
            window.location.href = "admindashboard.html";

        } else {
            alert("Invalid Admin Credentials ❌");
        }
    }


    /* ================= USER LOGIN ================= */
    else if (selectedRole === "user") {

        // get registered users from localStorage
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // check user exists
        let validUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (validUser) {

            alert("User Login Successful 🚗");

            // redirect user dashboard (FIXED PATH)
            window.location.href = "userdashboard.html";

        } else {
            alert("Invalid User Credentials ❌ Please Register First");
        }
    }

});