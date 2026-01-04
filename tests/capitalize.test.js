import capitalize from '../src/capitalize.js';

test('throws if input is not a string', () => {
    expect(() => capitalize()).toThrow();
});

test('runs if input is a string', () => {
    expect(() => capitalize('')).not.toThrow();
});
