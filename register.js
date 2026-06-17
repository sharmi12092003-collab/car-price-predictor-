document.getElementById("registerForm")
.addEventListener("submit", function(e){

e.preventDefault();

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const confirmPassword =
document.getElementById("confirmPassword").value;

/* VALIDATION */
if(password !== confirmPassword){
alert("Passwords do not match!");
return;
}

/* GET USERS FROM STORAGE */
let users =
JSON.parse(localStorage.getItem("users")) || [];

/* CHECK EXISTING USER */
let exists = users.find(u => u.email === email);

if(exists){
alert("User already registered!");
return;
}

/* SAVE USER */
users.push({
email: email,
password: password
});

localStorage.setItem("users", JSON.stringify(users));

alert("Registration Successful!");

window.location.href = "login.html";

});