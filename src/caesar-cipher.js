export default function caesarCipher(string, shift) {
    validateArguments(arguments);

    return string
        .split('')
        .map(letter => shiftLetter(letter, shift))
        .join('');
}

function shiftLetter(letter, shift) {
    const isLowerCase = letter >= 'a' && letter <= 'z';
    const isUpperCase = letter >= 'A' && letter <= 'Z';

    if (!isLowerCase && !isUpperCase) {
        return letter;
    }

    const alphabetLength = 26;
    let firstLetterOfAlphabet = isLowerCase ? 'a' : 'A';
    const minCharCode = firstLetterOfAlphabet.charCodeAt(0);
    const unwrappedShiftedCharCode = letter.charCodeAt(0) + shift;

    let alphabetDelta =
        (unwrappedShiftedCharCode - minCharCode) % alphabetLength;

    if (alphabetDelta < 0) {
        alphabetDelta += 26;
    }

    return String.fromCharCode(minCharCode + alphabetDelta);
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
