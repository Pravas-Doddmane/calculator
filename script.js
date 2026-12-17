
let display = document.getElementById("display");

// Add number or operator
function appendValue(value) {

    if (display.value === "Error") {
        display.value = "0";
    }

    if (display.value === "0" && !isNaN(value)) {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Clear display
function clearDisplay() {
    display.value = "0";
}

// Delete last character
function deleteNumber() {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
}

// Percentage
function percentage() {
    try {
        display.value = String(
            Number(display.value) / 100
        );
    } catch {
        display.value = "Error";
    }
}

// Calculate result
function calculate() {

    try {

        let expression = display.value;

        // Allow only calculator characters
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = String(
            Number(result.toPrecision(12))
        );

    } catch {
        display.value = "Error";
    }
}
