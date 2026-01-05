export default function analyzeArray() {
    validateArguments(arguments);
}

function validateArguments(args) {
    if (args.length !== 1) {
        throw TypeError('Expects exactly 1 argument');
    }
}
