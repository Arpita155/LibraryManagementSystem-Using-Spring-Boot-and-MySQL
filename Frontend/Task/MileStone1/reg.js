let currentStep = 0;
const steps = document.querySelectorAll(".form-step");
const indicators = document.querySelectorAll(".step");

function showStep(index) {
    steps.forEach(step => step.classList.remove("active"));
    indicators.forEach(step => step.classList.remove("active"));

    steps[index].classList.add("active");
    indicators[index].classList.add("active");
}

function nextStep() {
    if (currentStep < steps.length - 1) {
        currentStep++;
        showStep(currentStep);
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
    }
}

showStep(currentStep);