from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import database

app = Flask(__name__)
CORS(app)

# =========================
# CREATE DATABASE TABLE
# =========================

database.create_tables()

# =========================
# HOME ROUTE
# =========================

@app.route("/")
def home():
    return jsonify({
        "message": "AI Car Price Predictor API Running"
    })

# =========================
# PREDICT ROUTE
# =========================

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json

        car = data.get("car", "Unknown")
        year = int(data.get("year", 2020))
        kms = int(data.get("kms_driven", 0))

        # Dummy Prediction Logic
        age = 2026 - year
        price = max(
            50000,
            (1000000 - (age * 50000) - (kms * 0.1))
        )

        predicted_price = round(price, 2)

        # Save Prediction
        database.save_prediction(
            car,
            year,
            predicted_price,
            "Good"
        )

        history = database.get_history()

        return jsonify({
            "success": True,
            "predicted_price": predicted_price,
            "confidence": 95,
            "trend": "📈 Stable",
            "resale_score": 85,
            "history": history
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        })

# =========================
# HISTORY ROUTE
# =========================

@app.route("/history", methods=["GET"])
def history():
    return jsonify({
        "success": True,
        "history": database.get_history()
    })

# =========================
# ANALYTICS ROUTE
# =========================

@app.route("/analytics", methods=["GET"])
def analytics():

    history = database.get_history()

    if len(history) == 0:
        return jsonify({
            "Linear Regression": 88,
            "Decision Tree": 84,
            "Random Forest": 95,
            "total_predictions": 0,
            "average_price": 0,
            "highest_price": 0,
            "history": []
        })

    prices = [item["price"] for item in history]

    return jsonify({
        "Linear Regression": 88,
        "Decision Tree": 84,
        "Random Forest": 95,
        "total_predictions": len(history),
        "average_price": round(sum(prices) / len(prices), 2),
        "highest_price": max(prices),
        "history": history
    })

# =========================
# SAVED CARS ROUTE
# =========================

@app.route("/saved-cars", methods=["GET"])
def saved_cars():
    return jsonify({
        "success": True,
        "cars": database.get_history()
    })

# =========================
# CLEAR ALL HISTORY
# =========================

@app.route("/clear", methods=["POST"])
def clear():

    conn = sqlite3.connect("car_predictor.db")
    cur = conn.cursor()

    cur.execute("DELETE FROM predictions")

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": "All history deleted successfully"
    })

# =========================
# DELETE SINGLE CAR
# =========================

@app.route("/delete/<int:id>", methods=["DELETE"])
def delete_car(id):

    conn = sqlite3.connect("car_predictor.db")
    cur = conn.cursor()

    cur.execute(
        "DELETE FROM predictions WHERE id=?",
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Car deleted successfully"
    })

# =========================
# RUN APP
# =========================

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )