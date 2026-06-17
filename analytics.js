let chartInstance = null;

async function updateAnalytics() {

    try {

        const res = await fetch("http://127.0.0.1:5000/analytics");
        const data = await res.json();

        console.log("Analytics Data:", data);

        const lr = data.models["Linear Regression"].accuracy;
        const dt = data.models["Decision Tree"].accuracy;
        const rf = data.models["Random Forest"].accuracy;

        const avg = ((lr + dt + rf) / 3).toFixed(2);

        // =========================
        // STATS
        // =========================
        document.getElementById("aiAccuracy").innerText = avg + "%";
        document.getElementById("totalPredictions").innerText = data.stats.total;
        document.getElementById("avgPrice").innerText = "₹ " + Math.round(data.stats.avg);
        document.getElementById("highestPrice").innerText = "₹ " + data.stats.highest;

        // =========================
        // TABLE
        // =========================
        const table = document.getElementById("historyTable");
        table.innerHTML = "";

        data.history.forEach(item => {
            table.innerHTML += `
                <tr>
                    <td>${item.car}</td>
                    <td>${item.year}</td>
                    <td>₹ ${item.price}</td>
                    <td>${item.status}</td>
                </tr>
            `;
        });

        // =========================
        // CHART
        // =========================
        if (chartInstance) chartInstance.destroy();

        const ctx = document.getElementById("modelChart");

        chartInstance = new Chart(ctx, {
            type: "bar",
            data: {
                labels: ["Linear Regression", "Decision Tree", "Random Forest"],
                datasets: [{
                    label: "Accuracy %",
                    data: [lr, dt, rf],
                    backgroundColor: ["#3b82f6", "#f59e0b", "#10b981"]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });

    } catch (error) {
        console.log("Analytics Error:", error);
    }
}

window.onload = updateAnalytics;