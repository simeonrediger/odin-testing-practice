function validateArguments(args) {
    if (args.length !== 2) {
        throw TypeError();
    }

    if ([args[0], args[1]].some(arg => typeof arg !== 'number')) {
        throw TypeError();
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
