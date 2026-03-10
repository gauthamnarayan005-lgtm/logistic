// --- DOM Elements ---
const form = document.getElementById("prediction-form");
const predictBtn = document.getElementById("predict-btn");
const btnText = document.querySelector(".btn-text");
const btnSpinner = document.getElementById("btn-spinner");

const resultSection = document.getElementById("result-section");
const resultEmoji = document.getElementById("result-emoji");
const resultSpecies = document.getElementById("result-species");
const resultDescription = document.getElementById("result-description");
const confidenceFill = document.getElementById("confidence-fill");
const confidenceValue = document.getElementById("confidence-value");

const errorSection = document.getElementById("error-section");
const errorMessage = document.getElementById("error-message");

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
    btnText.classList.add("hidden");
    btnSpinner.classList.remove("hidden");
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
            // Update UI with response data
            resultEmoji.textContent = data.emoji;
            resultSpecies.textContent = data.species;
            
            // Optionally apply the backend color to the species text and progress bar
            resultSpecies.style.color = data.color;
            confidenceFill.style.backgroundColor = data.color;
            
            resultDescription.textContent = data.description;

            // Reset animation
            confidenceFill.style.width = "0%";
            confidenceValue.textContent = "0%";
            
            resultSection.classList.remove("hidden");

            // Trigger progress bar animation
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
        errorMessage.textContent = "Network error. Please make sure the server is running.";
        errorSection.classList.remove("hidden");
    } finally {
        // UI: remove loading state
        btnSpinner.classList.add("hidden");
        btnText.classList.remove("hidden");
        predictBtn.disabled = false;
    }
});