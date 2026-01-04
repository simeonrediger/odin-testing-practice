function validateArguments(args) {
    if (args.length !== 2) {
        throw TypeError('Must provide exactly 2 arguments');
    }

    if ([args[0], args[1]].some(arg => typeof arg !== 'number')) {
        throw TypeError('Both operands must be numbers');
    }
}

function add() {
    validateArguments(arguments);
}

function subtract() {
    validateArguments(arguments);
}

function multiply() {
    validateArguments(arguments);
}

function divide() {
    validateArguments(arguments);
}

const calculator = {
    add,
    subtract,
    multiply,
    divide,
};

export default calculator;
