export default function analyzeArray() {
    validateArguments(arguments);

    return {
        average: 0,
        min: 0,
        max: 0,
        length: 0,
    };
}

function validateArguments(args) {
    if (args.length !== 1) {
        throw TypeError('Expects exactly 1 argument');
    }

    if (!Array.isArray(args[0])) {
        throw TypeError('Expects an array');
    }

    const array = args[0];

    if (
        array.some(
            element => typeof element !== 'number' || Number.isNaN(element),
        )
    ) {
        throw TypeError('Array must only contain numbers');
    }
}
