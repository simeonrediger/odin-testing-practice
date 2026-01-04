import capitalize from '../src/capitalize.js';

test('runs if input is a string', () => {
    expect(() => capitalize('')).not.toThrow();
});

test('throws if input is missing', () => {
    expect(() => capitalize()).toThrow();
});

test('throws if input is undefined', () => {
    expect(() => capitalize(undefined)).toThrow();
});

test('throws if input is null', () => {
    expect(() => capitalize(null)).toThrow();
});

test('throws if input is a number', () => {
    expect(() => capitalize(1)).toThrow();
});

test('throws if input is an object', () => {
    expect(() => capitalize({})).toThrow();
});

test('outputs a string', () => {
    expect(typeof capitalize('abc')).toBe('string');
});

test('first letter is a capital letter', () => {
    const firstLetter = capitalize('abc')[0];
    expect(firstLetter).toBe(firstLetter.toUpperCase());
});

test('uppercase input matches output', () => {
    const input = 'abc';
    const upperCaseInput = input.toUpperCase();
    expect(capitalize(upperCaseInput)).toBe(upperCaseInput);
});

test('second letter can be lowercase', () => {
    expect(capitalize('abc')[1]).toBe('b');
});

test('all but first letter matches input', () => {
    const input = 'fq28%^&%VGddv5768D';
    expect(capitalize(input).slice(1)).toBe(input.slice(1));
});

test('capitalizes a lowercase letter', () => {
    expect(capitalize('a')).toBe('A');
});

test('empty string returns empty string', () => {
    expect(capitalize('')).toBe('');
});
