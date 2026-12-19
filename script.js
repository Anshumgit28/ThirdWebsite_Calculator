function calculate(operation) {

    const a = parseFloat(
        document.getElementById("num1").value
    );

    const b = parseFloat(
        document.getElementById("num2").value
    );

    const output = document.getElementById("result");

    if (isNaN(a) || isNaN(b)) {
        output.innerText = "Enter both numbers";
        return;
    }

    let result;

    try {
        switch (operation) {

            case "add":
                result = add(a, b);
                break;

            case "subtract":
                result = subtract(a, b);
                break;

            case "multiply":
                result = multiply(a, b);
                break;

            case "divide":
                result = divide(a, b);
                break;

            case "modulus":
                result = modulus(a, b);
                break;
        }

        output.innerText = "Result: " + result;

    } catch (error) {
        output.innerText = error.message;
    }
}

function clearAll() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerText = "Result: 0";
}