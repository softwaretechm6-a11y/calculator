
var buttons = document.querySelectorAll('.calc-btn');
var display = document.getElementById('display');

var expression = "";

buttons.forEach(function (button) {

    button.addEventListener('click', function () {

        var a = this.innerText;

        // Clear button
        if (a == "AC") {

            expression = "";
            display.value = "0";

            return;
        }

        // Number and decimal buttons
        if (!isNaN(a) || a == ".") {

            expression += a;
            display.value = expression;

        }

        // Operator buttons
        else if (
            a == "+" ||
            a == "−" ||
            a == "×" ||
            a == "÷"
        ) {

            if (a == "−") a = "-";
            if (a == "×") a = "*";
            if (a == "÷") a = "/";

            // Prevent multiple operators
            if (/[+\-*/]$/.test(expression)) {
                return;
            }

            expression += a;
            display.value = expression;

        }

        // Equal button
        else if (a == "=") {

            try {

                if (expression == "" || /[+\-*/.]$/.test(expression)) {
                    throw new Error("Invalid Expression");
                }

                var result = eval(expression);

                if (!isFinite(result)) {
                    throw new Error("Invalid Result");
                }

                display.value = result;

                expression = result.toString();

            }

            catch (error) {

                display.value = "Error";
                expression = "";

            }

        }

    });

});
