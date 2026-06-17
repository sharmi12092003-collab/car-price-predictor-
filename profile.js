let user = JSON.parse(localStorage.getItem("userProfile")) || {
    name: "AI User",
    email: "user@email.com",
    pic: "https://i.pravatar.cc/150?img=12"
};

// Load profile
document.getElementById("name").textContent = user.name;
document.getElementById("email").textContent = user.email;
document.getElementById("profilePic").src = user.pic;

// Dummy stats (connect your app later)
const history = JSON.parse(localStorage.getItem("carHistory")) || [];
const saved = JSON.parse(localStorage.getItem("savedCars")) || [];

document.getElementById("totalPred").textContent = history.length;
document.getElementById("savedCars").textContent = saved.length;

// highest value
let highest = 0;
history.forEach(c => {
    let p = Number(c.price) || 0;
    if (p > highest) highest = p;
});
document.getElementById("topPrice").textContent = "₹" + highest.toLocaleString();

// EDIT PROFILE
function editProfile() {
    let newName = prompt("Enter your name:", user.name);
    let newEmail = prompt("Enter your email:", user.email);

    if (newName) user.name = newName;
    if (newEmail) user.email = newEmail;

    localStorage.setItem("userProfile", JSON.stringify(user));
    location.reload();
}

// CHANGE IMAGE
function changePic() {
    let url = prompt("Enter image URL:");

    let user = JSON.parse(localStorage.getItem("userProfile")) || {};

    if (url) {
        user.pic = url;
        localStorage.setItem("userProfile", JSON.stringify(user));
        location.reload();
    }
}