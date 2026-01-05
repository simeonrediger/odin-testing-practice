export default function analyzeArray(nums) {
    validateArguments(arguments);

    return {
        average: getAverage(nums),
        min: getMin(nums),
        max: getMax(nums),
        length: nums.length,
    };
}

function getAverage(nums) {
    if (
        nums.length === 0 ||
        (nums.includes(Infinity) && nums.includes(-Infinity))
    ) {
        return undefined;
    }

    const sum = nums.reduce((sum, num) => (sum += num), 0);
    return sum / nums.length;
}

function getMin(nums) {
    if (nums.length === 0) {
        return undefined;
    }

    return Math.min(...nums);
}

function getMax(nums) {
    if (nums.length === 0) {
        return undefined;
    }

    return Math.max(...nums);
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
