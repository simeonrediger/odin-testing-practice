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

describe('throws if fewer or more than 1 arg provided', () => {
    test.each([
        { variation: 'no args', args: [] },
        {
            variation: '2 args',
            args: [
                [1, 2],
                [3, 4],
            ],
        },
    ])('$variation: $args', ({ args }) => {
        expect(() => analyzeArray(...args)).toThrow();
    });
});
