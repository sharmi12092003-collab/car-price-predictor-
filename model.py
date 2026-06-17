import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score, mean_squared_error
import numpy as np

def run_models():

    # LOAD YOUR ORIGINAL DATASET
    df = pd.read_csv("C:\Users\sharm\OneDrive\Desktop\IIT MANDI NOTES\cars24data.csv")

    # Example features (change based on your dataset)
    X = df[['year', 'present_price', 'kms_driven']]
    y = df['selling_price']

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    models = {
        "Linear Regression": LinearRegression(),
        "Decision Tree": DecisionTreeRegressor(),
        "Random Forest": RandomForestRegressor(n_estimators=100)
    }

    results = {}

    for name, model in models.items():
        model.fit(X_train, y_train)
        preds = model.predict(X_test)

        r2 = r2_score(y_test, preds)
        rmse = np.sqrt(mean_squared_error(y_test, preds))

        results[name] = {
            "accuracy": round(r2 * 100, 2),
            "rmse": round(rmse, 2)
        }

    return results