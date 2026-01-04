export default function caesarCipher(string, shift) {
    if (arguments.length !== 2) {
        throw new TypeError('Must provide exactly 2 arguments');
    }

    if (typeof string !== 'string') {
        throw new TypeError('First argument must be a string');
    }

    if (!Number.isInteger(shift)) {
        throw new TypeError('Second argument must be an integer');
    }
}
