const {
    add,
    subtract,
    multiply,
    divide,
    modulus
} = require("./calculator");

test("Addition of two numbers", () => {
    expect(add(10, 5)).toBe(15);
});

test("Subtraction of two numbers", () => {
    expect(subtract(10, 5)).toBe(5);
});

test("Multiplication of two numbers", () => {
    expect(multiply(10, 5)).toBe(50);
});

test("Division of two numbers", () => {
    expect(divide(10, 5)).toBe(2);
});

test("Modulus of two numbers", () => {
    expect(modulus(10, 3)).toBe(1);
});

test("Division by zero", () => {
    expect(() => divide(10, 0))
        .toThrow("Cannot divide by zero");
});

test("Modulus by zero", () => {
    expect(() => modulus(10, 0))
        .toThrow("Cannot divide by zero");
});

test("Addition of negative numbers", () => {
    expect(add(-10, -5)).toBe(-15);
});