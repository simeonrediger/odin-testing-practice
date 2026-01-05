export default function analyzeArray() {
    validateArguments(arguments);
}

function validateArguments(args) {
    if (args.length !== 1) {
        throw TypeError('Expects exactly 1 argument');
    }

    if (!Array.isArray(args[0])) {
        throw TypeError('Expects an array');
    }
}
