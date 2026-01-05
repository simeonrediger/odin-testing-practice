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

describe('throws if arg is not an array', () => {
    test.each([
        undefined,
        null,
        true,
        '',
        'abc',
        '123',
        { array: [1] },
        { num: 1 },
    ])('%p', value => {
        expect(() => analyzeArray(value)).toThrow();
    });
});

describe('throws if any array elements are not numbers', () => {
    test.each([
        { array: ['123'] },
        { array: ['abc', '123'] },
        { array: [1, undefined] },
        { array: [1, null] },
        { array: [1, true] },
        { array: [1, '2'] },
        { array: [1, [1]] },
        { array: [1, NaN] },
    ])('$array', ({ array }) => {
        expect(() => analyzeArray(array)).toThrow();
    });
});

const validArrays = [
    { array: [] },
    { array: [1, 2, 3] },
    { array: [-5, 4, 0, 1] },
    { array: [4.3, 0.3, 0.1 + 0.2, -9.6] },
    { array: [1523789, 143278, 1423, 512389] },
];

describe('returns a plain object', () => {
    test.each(validArrays)('$array', ({ array }) => {
        const output = analyzeArray(array);
        expect(typeof output).toBe('object');
        expect(output).not.toBe(null);
        expect(Array.isArray(output)).toBe(false);
    });
});

describe('has average, min, max, and length properties', () => {
    test.each(validArrays)('$array', ({ array }) => {
        const output = analyzeArray(array);

        ['average', 'min', 'max'].forEach(property =>
            expect(Object.hasOwn(output, property)).toBe(true),
        );

        expect(output.length).toBeDefined();
    });
});

describe('returns the correct average', () => {
    test.each([
        { array: [], expectation: undefined },
        { array: [1, 2, 3], expectation: 2 },
        { array: [-5, 4, 0, 1], expectation: 0 },
        { array: [Infinity, 8, -2], expectation: Infinity },
        { array: [1, 6, -Infinity, Infinity], expectation: undefined },
        { array: [4.3, 0.3, 0.1 + 0.2, -9.6], expectation: -1.175 },
        { array: [1523789, 143278, 1423, 512389], expectation: 545219.75 },
    ])('$array', ({ array, expectation }) => {
        const average = analyzeArray(array).average;

        if (expectation === undefined) {
            expect(average).toBeUndefined();
        } else {
            expect(average).toBeCloseTo(expectation);
        }
    });
});

describe('returns the correct min', () => {
    test.each([
        { array: [], expectation: undefined },
        { array: [1, 2, 3], expectation: 1 },
        { array: [-5, 4, 0, 1], expectation: -5 },
        { array: [Infinity, 8, -2], expectation: -2 },
        { array: [1, 6, -Infinity, Infinity], expectation: -Infinity },
        { array: [4.3, 0.3, 0.1 + 0.2, -9.6], expectation: -9.6 },
        { array: [1523789, 143278, 1423, 512389], expectation: 1423 },
    ])('$array', ({ array, expectation }) => {
        const min = analyzeArray(array).min;

        if (expectation === undefined) {
            expect(min).toBeUndefined();
        } else {
            expect(min).toBeCloseTo(expectation);
        }
    });
});

describe('returns the correct max', () => {
    test.each([
        { array: [], expectation: undefined },
        { array: [1, 2, 3], expectation: 3 },
        { array: [-5, 4, 0, 1], expectation: 4 },
        { array: [Infinity, 8, -2], expectation: Infinity },
        { array: [1, 6, -Infinity, Infinity], expectation: Infinity },
        { array: [4.3, 0.3, 0.1 + 0.2, -9.6], expectation: 4.3 },
        { array: [1523789, 143278, 1423, 512389], expectation: 1523789 },
    ])('$array', ({ array, expectation }) => {
        const max = analyzeArray(array).max;

        if (expectation === undefined) {
            expect(max).toBeUndefined();
        } else {
            expect(max).toBeCloseTo(expectation);
        }
    });
});

describe('returns the correct length', () => {
    test.each([
        { array: [], expectation: 0 },
        { array: [1523789], expectation: 1 },
        { array: [123412, -Infinity], expectation: 2 },
        { array: [1, 2, 3], expectation: 3 },
        { array: [-5, 4, 0, 1], expectation: 4 },
        { array: [4.3, 0.3, 0.1 + 0.2, -9.6, 50, 23], expectation: 6 },
    ])('$array', ({ array, expectation }) => {
        const length = analyzeArray(array).length;
        expect(length).toBeCloseTo(expectation);
    });
});
