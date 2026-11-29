
/* ==========================================
   Week 4 - Functions & Git
   ========================================== */


/* Task 1: Greet User */

function greetUser(name) {
    return "Hello, " + name + "!";
}

console.log(greetUser("Fatuma"));
console.log(greetUser("Asha"));


/* Task 2: Tip Calculator */

function calculateTip(bill, tipPercent) {
    return bill * (tipPercent / 100);
}

console.log(calculateTip(50, 20));
console.log(calculateTip(80, 15));


/* Task 3: Celsius to Fahrenheit */

function celsiusToFahrenheit(c) {
    return (c * 9) / 5 + 32;
}

console.log(celsiusToFahrenheit(0));
console.log(celsiusToFahrenheit(100));
console.log(celsiusToFahrenheit(25));


/* Task 4: Is Adult? */

const isAdult = (age) => age >= 18;

console.log(isAdult(20));
console.log(isAdult(15));
console.log(isAdult(18));
