// Load user profile
document.addEventListener("DOMContentLoaded", function () {

    let user = JSON.parse(localStorage.getItem("userProfile")) || {
        name: "User",
        pic: "https://i.pravatar.cc/150?img=12"
    };

    document.getElementById("usernameDisplay").textContent = user.name;
    document.getElementById("dashboardProfilePic").src = user.pic;
});

// OPEN MODAL
function openProfileModal() {
    document.getElementById("profileModal").style.display = "flex";
}

// CLOSE MODAL
function closeProfileModal() {
    document.getElementById("profileModal").style.display = "none";
}

// SAVE PROFILE
function saveProfile() {

    let newName = document.getElementById("newUsername").value;

    let user = JSON.parse(localStorage.getItem("userProfile")) || {};

    if (newName) user.name = newName;

    localStorage.setItem("userProfile", JSON.stringify(user));

    document.getElementById("usernameDisplay").textContent = user.name;

    closeProfileModal();
}

// LIVE SYNC (other pages)
window.addEventListener("storage", function () {

    let user = JSON.parse(localStorage.getItem("userProfile")) || {};

    document.getElementById("usernameDisplay").textContent = user.name;
    document.getElementById("dashboardProfilePic").src = user.pic;

});