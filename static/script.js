// --- DOM Elements ---
const form = document.getElementById("prediction-form");
const predictBtn = document.getElementById("predict-btn");
const resultSection = document.getElementById("result-section");
const errorSection = document.getElementById("error-section");
const resultEmoji = document.getElementById("result-emoji");
const resultSpecies = document.getElementById("result-species");
const resultDescription = document.getElementById("result-description");
const resultBadgeDot = document.getElementById("result-badge-dot");
const errorMessage = document.getElementById("error-message");
const confidenceFill = document.getElementById("confidence-fill");
const confidenceValue = document.getElementById("confidence-value");

// --- Form Submit ---
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Gather values
    const payload = {
        sepal_length: document.getElementById("sepal_length").value,
        sepal_width: document.getElementById("sepal_width").value,
        petal_length: document.getElementById("petal_length").value,
        petal_width: document.getElementById("petal_width").value
    };

    // UI: loading state
    predictBtn.classList.add("loading");
    predictBtn.disabled = true;
    resultSection.classList.add("hidden");
    errorSection.classList.add("hidden");

    try {
        const res = await fetch("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (data.success) {
            resultEmoji.textContent = data.emoji;
            resultSpecies.textContent = data.species;
            resultSpecies.style.color = data.color;
            resultDescription.textContent = data.description;
            resultBadgeDot.style.background = data.color;

            // Animate confidence bar
            confidenceFill.style.width = "0%";
            confidenceValue.textContent = "0%";
            resultSection.classList.remove("hidden");

            // Trigger confidence animation after a brief delay
            requestAnimationFrame(() => {
                setTimeout(() => {
                    confidenceFill.style.width = data.confidence + "%";
                    confidenceValue.textContent = data.confidence + "%";
                }, 100);
            });
        } else {
            errorMessage.textContent = data.error || "Prediction failed.";
            errorSection.classList.remove("hidden");
        }
    } catch (err) {
        errorMessage.textContent = "Network error. Please try again.";
        errorSection.classList.remove("hidden");
    } finally {
        predictBtn.classList.remove("loading");
        predictBtn.disabled = false;
    }
});
