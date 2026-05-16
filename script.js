// ============================================
// PART 1: SIMPLE PROGRAM LOGIC
// ============================================

// Display welcome message
document.getElementById("output").innerHTML = "<h2>Welcome to the Structured Programming Tutorial!</h2>";

// ============================================
// PART 2: BASIC ARITHMETIC OPERATIONS
// ============================================

let num1 = 10;
let num2 = 5;
let sum = num1 + num2;
document.getElementById("output").innerHTML += `<p><strong>Basic Arithmetic:</strong> The sum of ${num1} and ${num2} is ${sum}</p>`;

// ============================================
// PART 3: CONDITIONAL STATEMENTS
// ============================================

if (sum > 10) {
    document.getElementById("output").innerHTML += "<p><strong>Conditional Logic:</strong> The sum is greater than 10.</p>";
} else {
    document.getElementById("output").innerHTML += "<p><strong>Conditional Logic:</strong> The sum is not greater than 10.</p>";
}

// ============================================
// PART 4: IMPLEMENTING LOOPS
// ============================================

document.getElementById("output").innerHTML += "<p><strong>Loop - Counting from 1 to 5:</strong></p>";
for (let i = 1; i <= 5; i++) {
    document.getElementById("output").innerHTML += `<p>  ${i}</p>`;
}

// ============================================
// PART 5: MODULARIZING CODE WITH FUNCTIONS
// ============================================

// Function to calculate the sum of two numbers
function calculateSum(a, b) {
    return a + b;
}

// Function to evaluate and return a message based on the result
function displayResult(result) {
    if (result > 10) {
        return "The sum is greater than 10.";
    } else {
        return "The sum is not greater than 10.";
    }
}

// Use the modularized functions
document.getElementById("output").innerHTML += "<p><strong>Modularized Functions:</strong></p>";
let result = calculateSum(num1, num2);
document.getElementById("output").innerHTML += `<p>The sum of ${num1} and ${num2} is ${result}</p>`;
document.getElementById("output").innerHTML += `<p>${displayResult(result)}</p>`;

// ============================================
// PART 6: IDENTIFYING AND REFACTORING UNSTRUCTURED CODE
// ============================================

// Unstructured approach (repetitive code)
document.getElementById("output").innerHTML += "<p><strong>Unstructured Code (Before Refactoring):</strong></p>";
document.getElementById("output").innerHTML += "<p>Sum: " + calculateSum(3, 4) + "</p>";
document.getElementById("output").innerHTML += "<p>Sum: " + calculateSum(7, 8) + "</p>";
document.getElementById("output").innerHTML += "<p>Sum: " + calculateSum(2, 3) + "</p>";

// Structured and modular approach (refactored using loop)
document.getElementById("output").innerHTML += "<p><strong>Structured Code (After Refactoring):</strong></p>";
let numbers = [[3, 4], [7, 8], [2, 3]];
numbers.forEach(pair => {
    document.getElementById("output").innerHTML += `<p>Sum: ${calculateSum(pair[0], pair[1])}</p>`;
});

// ============================================
// ADDITIONAL EXAMPLE: MODULAR STRUCTURE WITH MULTIPLE OPERATIONS
// ============================================

document.getElementById("output").innerHTML += "<p><strong>Advanced Modularization Example:</strong></p>";

// Function for multiplication
function calculateProduct(a, b) {
    return a * b;
}

// Function for subtraction
function calculateDifference(a, b) {
    return a - b;
}

// Function to display multiple operations
function performOperations(num1, num2) {
    let operations = {
        sum: calculateSum(num1, num2),
        product: calculateProduct(num1, num2),
        difference: calculateDifference(num1, num2)
    };
    return operations;
}

// Use the advanced modular functions
let a = 6;
let b = 4;
let results = performOperations(a, b);
document.getElementById("output").innerHTML += `<p>Operations on ${a} and ${b}:</p>`;
document.getElementById("output").innerHTML += `<p>  • Sum: ${results.sum}</p>`;
document.getElementById("output").innerHTML += `<p>  • Product: ${results.product}</p>`;
document.getElementById("output").innerHTML += `<p>  • Difference: ${results.difference}</p>`;
