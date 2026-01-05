export default function caesarCipher(string, shift) {
    validateArguments(arguments);
    return string;
}

function validateArguments(args) {
    const string = args[0];
    const shift = args[1];

    if (args.length !== 2) {
        throw new TypeError('Must provide exactly 2 arguments');
    }

    if (typeof string !== 'string') {
        throw new TypeError('First argument must be a string');
    }

    if (!Number.isInteger(shift)) {
        throw new TypeError('Second argument must be an integer');
    }
}
