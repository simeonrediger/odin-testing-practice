import capitalize from '../src/capitalize.js';

test('throws if input is missing', () => {
    expect(() => capitalize()).toThrow();
});

test('runs if input is a string', () => {
    expect(() => capitalize('')).not.toThrow();
});
