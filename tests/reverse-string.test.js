import reverseString from '../src/reverse-string.js';

test.each([
    ['string', () => reverseString('abc')],
    ['string of numbers', () => reverseString('123')],
    ['empty string', () => reverseString('')],
])('accepts %s', (name, call) => {
    expect(call).not.toThrow();
});
