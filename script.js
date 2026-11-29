
// Задача 1.1 

function convertTemperature(celsius, toFahrenheit) {
    if (toFahrenheit === true) {
        return (celsius * 9 / 5) + 32;
    } else {
        return (celsius - 32) * 5 / 9;
    }
}

console.log(convertTemperature(0, true));
console.log(convertTemperature(100, true));
console.log(convertTemperature(32, false));
console.log(convertTemperature(212, false));


// Задача 1.2

function validatePassword(password) {
    const hasLength = password.length > 8;
    const hasLetter = /[a-zA-Zа-яА-ЯёЁ]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    return hasLength && hasLetter && hasNumber;
}

console.log(validatePassword("hello12345"));
console.log(validatePassword("password"));
console.log(validatePassword("123456789"));


// Задача 1.3

function calculate(a, b, operation) {
    if (operation === "+") {
        return a + b;
    } else if (operation === "-") {
        return a - b;
    } else if (operation === "*") {
        return a * b;
    } else if (operation === "/") {
        if (b === 0) {
            return "На ноль делить нельзя!";
        }
        return a / b;
    }
}

console.log(calculate(10, 5, "+"));
console.log(calculate(10, 5, "-"));
console.log(calculate(10, 5, "*"));
console.log(calculate(10, 5, "/"));


// Задача 2 

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");
const buttons = document.querySelectorAll(".operation-btn");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const a = Number(num1.value);
        const b = Number(num2.value);
        const operation = button.dataset.operation;

        if (num1.value === "" || num2.value === "") {
            result.textContent = "Введите оба числа";
            return;
        }

        result.textContent = "Результат: " + calculate(a, b, operation);
    });
});
