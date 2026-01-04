function validateArguments(args) {
    if (args.length !== 2) {
        throw TypeError('Must provide exactly 2 arguments');
    }

    if ([args[0], args[1]].some(arg => typeof arg !== 'number')) {
        throw TypeError('Both operands must be numbers');
    }
}

function add(operand1, operand2) {
    validateArguments(arguments);
    return operand1 + operand2;
}

function subtract(operand1, operand2) {
    validateArguments(arguments);
    return operand1 - operand2;
}

function multiply(operand1, operand2) {
    validateArguments(arguments);
    return operand1 * operand2;
}

function divide(operand1, operand2) {
    validateArguments(arguments);
    return operand1 / operand2;
}

const calculator = {
    add,
    subtract,
    multiply,
    divide,
};

export default calculator;
