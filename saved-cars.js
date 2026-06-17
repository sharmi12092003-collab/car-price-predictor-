const savedCars = JSON.parse(localStorage.getItem("savedCars")) || [];

const container = document.getElementById("carContainer");

const totalSaved = document.getElementById("totalSaved");
const avgSavedPrice = document.getElementById("avgSavedPrice");
const topSaved = document.getElementById("topSaved");

let total = 0;
let highest = 0;

// =========================
// RENDER CARS
// =========================
function renderCars() {

    container.innerHTML = "";
    total = 0;
    highest = 0;

    savedCars.forEach((car, index) => {

        const price = Number(car.price) || 0;

        total += price;
        if (price > highest) highest = price;

        const card = document.createElement("div");
        card.classList.add("car-card");

        card.innerHTML = `
            <button class="delete-btn" onclick="deleteCar(${index})">🗑</button>

            <h3>${car.name}</h3>
            <p>Year: ${car.year}</p>
            <p>₹ ${price.toLocaleString()}</p>
            <p>Saved Prediction</p>
        `;

        container.appendChild(card);
    });

    // =========================
    // STATS
    // =========================
    totalSaved.textContent = savedCars.length;

    avgSavedPrice.textContent = savedCars.length
        ? "₹ " + Math.round(total / savedCars.length).toLocaleString()
        : "₹ 0";

    topSaved.textContent = "₹ " + highest.toLocaleString();
}

// =========================
// DELETE CAR
// =========================
function deleteCar(index) {
    savedCars.splice(index, 1);
    localStorage.setItem("savedCars", JSON.stringify(savedCars));
    renderCars();
}

// LOAD ON PAGE OPEN
document.addEventListener("DOMContentLoaded", renderCars);