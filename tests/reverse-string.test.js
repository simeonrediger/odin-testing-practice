import reverseString from '../src/reverse-string.js';

test.each([
    ['string', () => reverseString('abc')],
    ['string of numbers', () => reverseString('123')],
    ['empty string', () => reverseString('')],
])('accepts %s', (name, call) => {
    expect(call).not.toThrow();
});

test.each([
    ['missing', () => reverseString()],
    ['undefined', () => reverseString(undefined)],
    ['null', () => reverseString(null)],
    ['number', () => reverseString(1)],
    ['object', () => reverseString({})],
])('throws for %s input', (name, call) => {
    expect(call).toThrow();
});

test('returns a string', () => {
    expect(typeof reverseString('abc')).toBe('string');
});

test('returns a same-length string', () => {
    const input = 'abc123';
    expect(reverseString(input).length).toBe(input.length);
});

test('first character of input is last character of output', () => {
    const charTest = input => {
        const output = reverseString(input);
        expect(output[output.length - 1]).toBe(input[0]);
    };

    charTest('abc123');
    charTest('The quick brown fox jumps over the lazy dog.');
    charTest('');
});

test('output is reverse of input', () => {
    expect(reverseString('abc123')).toBe('321cba');
    expect(reverseString('The quick brown fox.')).toBe('.xof nworb kciuq ehT');
    expect(reverseString('7y89^&TCD')).toBe('DCT&^98y7');
});
