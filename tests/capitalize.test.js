import capitalize from '../src/capitalize.js';

test('throws if input is not a string', () => {
    expect(() => capitalize()).toThrow();
});
