"use strict";

const displayScreen = document.querySelector(".display-screen")
const buttonsParent = document.querySelector(".btn-numbers");
const buttons = document.querySelectorAll(".btn");
const themeBtnsParent = document.querySelector(".theme-btn-parent");
const themeDot = document.querySelector(".theme-dot");

let numArr = [];        // here push the string of numbers along with operators, just like how the user typed

let numStr = "";       // build the string of numbers

const obj = {         // obj["+"] will allow to access the function
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "x": (a, b) => a * b,
    "/": (a, b) => a / b,
}

const operators = ["+", "-", "x", "/"];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."];

const isOperator = function (item) {
    return operators.includes(item);
}

const displayOnScreen = function (text) {
    displayScreen.textContent = text;
    displayScreen.scrollLeft = displayScreen.scrollWidth;
}


// main logic
buttonsParent.addEventListener("click", function (e) {
    const btn = e.target.closest(".btn");
    if (!btn) return;

    const input = btn.textContent;

    if (input === "=") {
        if (numStr !== "") {
            numArr.push(numStr);
        }

        if (numArr.length === 0) return;    // if numArr is empty, return

        if (isOperator(numArr.at(-1))) return;    // if last input is operator, return

        const calcArr = numArr.map(el => isOperator(el) ? el : +el);   //here numArr = ["20", "+", "5", "-", "4"]. Looping with map to convert string numbers to real numbers, now calcArr will be = [20, "+", 5, "-", 4]

        console.log(calcArr);

        //performing calculation
        for (let i = 0; i < calcArr.length; i++) {
            if (calcArr[i] === "/") {
                calcArr.splice(i - 1, 3, obj["/"](calcArr[i - 1], calcArr[i + 1]));
                i -= 1;
            }
            if (calcArr[i] === "x") {
                calcArr.splice(i - 1, 3, obj["x"](calcArr[i - 1], calcArr[i + 1]));
                i -= 1;
            }
        }



        for (let i = 0; i < calcArr.length; i++) {
            if (calcArr[i] === "+") {
                calcArr.splice(i - 1, 3, obj["+"](calcArr[i - 1], calcArr[i + 1]));
                i -= 1;
            }
            if (calcArr[i] === "-") {
                calcArr.splice(i - 1, 3, obj["-"](calcArr[i - 1], calcArr[i + 1]));
                i -= 1;
            }
        }

        if (!Number.isFinite(calcArr[0])) {   //checking for conditon when the calculation result is not a number
            displayOnScreen("Invalid Format");
            numArr = [];
            numStr = "";

            return;
        }

        const result = Number(calcArr[0].toFixed(2));
        displayOnScreen(result);

        numArr = [];
        numStr = "";
        displayOnScreen("");

        return;
    }


    if (input === "DEL") {
        if (numStr === "" && numArr.length === 0) {
            displayOnScreen("");
            return;
        };

        if (numStr !== "") {
            numStr = numStr.slice(0, -1);
        } else {
            numArr.pop();
            numStr = numArr.pop();
        }

        displayOnScreen(numArr.join("") + numStr);

        return;
    }


    if (numbers.includes(input)) {
        if (input === "." && numStr.includes(".")) return;      // no double dot
        if (input === "." && numStr === "") numStr = "0";      // "." becomes "0."
        if (numStr === "0" && input !== ".") numStr = "";      // stops 0008

        numStr += input;

        displayOnScreen(numArr.join("") + numStr);
    }


    if (operators.includes(input)) {
        if (numStr === "" && numArr.length === 0) {
            return;
        }

        if (numStr === "" && isOperator(numArr.at(-1))) {   // if two operators pressed in a row, replace previous one with current one
            numArr[numArr.length - 1] = input;
            displayOnScreen(numArr.join(""));

            return;
        }

        if (numStr !== "") {
            numArr.push(numStr);
            numArr.push(input);
        }

        displayOnScreen(numArr.join(""));

        numStr = "";
    }

    if (input === "RESET") {
        numArr = [];
        numStr = "";
        displayOnScreen("");

        return;
    }
});


// changing theme 
themeBtnsParent.addEventListener("click", function (e) {
    const btn = e.target.closest(".theme-btn");
    if (!btn) return;

    document.body.dataset.theme = btn.textContent;
});
