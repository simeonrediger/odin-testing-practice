import capitalize from '../src/capitalize.js';

test('runs if input is a string', () => {
    expect(() => capitalize('')).not.toThrow();
});

test('throws if input is missing', () => {
    expect(() => capitalize()).toThrow();
});
