import analyzeArray from '../src/analyze-array.js';

describe('accepts an array of only numbers', () => {
    test.each([
        { array: [] },
        { array: [1, 2, 3] },
        { array: [4.6, -3, 0, 9412] },
    ])('$array', ({ array }) => {
        expect(() => analyzeArray(array)).not.toThrow();
    });
});
