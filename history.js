async function renderHistory() {

    const res = await fetch("http://127.0.0.1:5000/analytics");
    const data = await res.json();

    const historyData = data.history;

    const table = document.getElementById("historyTable");
    const totalPredictions = document.getElementById("totalPredictions");
    const avgPrice = document.getElementById("avgPrice");
    const highestPrice = document.getElementById("highestPrice");

    table.innerHTML = "";

    let total = 0;
    let highest = 0;

    historyData.forEach(car => {

        const price = Number(car.price) || 0;

        total += price;

        if (price > highest) highest = price;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${car.car}</td>
            <td>${car.year}</td>
            <td>₹${price.toLocaleString()}</td>
            <td>${car.status}</td>
        `;

        table.appendChild(row);
    });

    totalPredictions.textContent = historyData.length;

    avgPrice.textContent = historyData.length
        ? "₹" + Math.round(total / historyData.length).toLocaleString()
        : "₹0";

    highestPrice.textContent = "₹" + highest.toLocaleString();
}

document.addEventListener("DOMContentLoaded", renderHistory);