export default function reverseString(string) {
    if (typeof string !== 'string') {
        throw new TypeError();
    }

    return '.'.repeat(string.length);
}
