function validateInput(input) {
    if (typeof input !== 'number') {
        throw TypeError();
    }
}

function add(input) {
    validateInput(input);
}

function subtract(input) {
    validateInput(input);
}

function multiply(input) {
    validateInput(input);
}

function divide(input) {
    validateInput(input);
}

const calculator = {
    add,
    subtract,
    multiply,
    divide,
};

export default calculator;
