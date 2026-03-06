"""
Train a Logistic Regression classifier on the Iris dataset and save the model pipeline.
"""
import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
from sklearn.pipeline import Pipeline
import joblib

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "Iris.csv")
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

def main():
    # Load data
    df = pd.read_csv(DATA_PATH)
    print(f"Dataset loaded: {df.shape[0]} samples, {df.shape[1]} columns")

    # Features and target
    X = df.iloc[:, 1:5]   # SepalLengthCm, SepalWidthCm, PetalLengthCm, PetalWidthCm
    y = df.iloc[:, 5]     # Species

    # Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # Build pipeline: StandardScaler + LogisticRegression
    pipeline = Pipeline([
        ("scaler", StandardScaler()),
        ("logistic", LogisticRegression(max_iter=200))
    ])

    # Train
    pipeline.fit(X_train, y_train)

    # Evaluate
    y_pred = pipeline.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"\nAccuracy: {acc:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    # Save
    joblib.dump(pipeline, MODEL_PATH)
    print(f"\nModel saved to {MODEL_PATH}")

if __name__ == "__main__":
    main()
