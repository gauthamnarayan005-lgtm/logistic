"""
Flask web application for Iris species prediction using Logistic Regression.
"""
import os
import joblib
import numpy as np
from flask import Flask, render_template, request, jsonify

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

app = Flask(__name__)

# Load trained model pipeline
model = joblib.load(MODEL_PATH)

# Species info for rich responses
SPECIES_INFO = {
    "Iris-setosa": {
        "emoji": "🌸",
        "color": "#FF6B9D",
        "description": "Known for its small, delicate petals and distinctive wide sepals."
    },
    "Iris-versicolor": {
        "emoji": "🌺",
        "color": "#845EC2",
        "description": "A versatile species with medium-sized petals and balanced proportions."
    },
    "Iris-virginica": {
        "emoji": "🌷",
        "color": "#00C9A7",
        "description": "The largest Iris variety, featuring long petals and impressive blooms."
    }
}


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        features = np.array([[
            float(data["sepal_length"]),
            float(data["sepal_width"]),
            float(data["petal_length"]),
            float(data["petal_width"])
        ]])

        prediction = model.predict(features)[0]
        probabilities = model.predict_proba(features)[0]
        confidence = float(max(probabilities)) * 100
        info = SPECIES_INFO.get(prediction, {})

        return jsonify({
            "success": True,
            "species": prediction,
            "confidence": round(confidence, 1),
            "emoji": info.get("emoji", "🌿"),
            "color": info.get("color", "#6C63FF"),
            "description": info.get("description", "")
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 400


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
