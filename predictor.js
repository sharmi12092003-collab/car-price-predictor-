async function predictPrice() {

    const carName = document.getElementById("carName").value.trim();
    const year = document.getElementById("year").value;
    const presentPrice = document.getElementById("presentPrice").value;
    const kmsDriven = document.getElementById("kmsDriven").value;
    const fuelType = document.getElementById("fuelType").value;
    const transmission = document.getElementById("transmission").value;

    if (!carName || !year || !presentPrice || !kmsDriven) {
        alert("Please fill all fields correctly.");
        return;
    }

    try {

        const res = await fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                car: carName,
                year: parseInt(year),
                present_price: parseFloat(presentPrice),
                kms_driven: parseInt(kmsDriven),
                fuel: fuelType,
                transmission: transmission
            })
        });

        const result = await res.json();

        console.log("Predict Result:", result);

        // =========================
        // 1. UPDATE UI
        // =========================
        document.getElementById("predictedPrice").innerHTML =
            `₹ ${result.predicted_price} Lakh`;

        document.getElementById("confidence").innerHTML =
            `AI Confidence: ${result.confidence}%`;

        document.getElementById("marketTrend").innerHTML =
            `Market Trend: ${result.trend}`;

        document.getElementById("resaleScore").innerHTML =
            `Resale Score: ${result.resale_score}/100`;

        // =========================
        // 2. SAVE TO SAVED CARS (localStorage)
        // =========================
        let savedCars = JSON.parse(localStorage.getItem("savedCars")) || [];

        savedCars.push({
            name: carName,
            year: year,
            price: result.predicted_price
        });

        localStorage.setItem("savedCars", JSON.stringify(savedCars));

        // =========================
        // 🔥 POPUP MESSAGE (CAR SAVED)
        // =========================
        const msg = document.getElementById("savedMessage");

        if (msg) {
            msg.innerText = "Car Saved Successfully 🚗❤️";
            msg.style.display = "block";

            setTimeout(() => {
                msg.style.display = "none";
            }, 2000);
        }

        // =========================
        // 3. UPDATE HISTORY
        // =========================
        if (typeof loadHistory === "function") {
            loadHistory();
        }

        // =========================
        // 4. UPDATE ANALYTICS
        // =========================
        if (typeof updateAnalytics === "function") {
            updateAnalytics();
        }

        // SUCCESS ALERT
        alert("Prediction Completed Successfully 🚀");

    } catch (err) {
        console.error(err);
        alert("Backend not running or error occurred");
    }
}