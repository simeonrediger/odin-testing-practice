import calculator from '../src/calculator.js';

describe.each([
    ['add', calculator.add],
    ['subtract', calculator.subtract],
    ['multiply', calculator.multiply],
    ['divide', calculator.divide],
])('%s', (_, operate) => {
    test('property exists', () => {
        expect(operate).toBeDefined();
    });

    test('is a method', () => {
        expect(typeof operate).toBe('function');
    });

    test('accepts 2 numbers', () => {
        expect(() => operate(1, 2)).not.toThrow();
        expect(() => operate(-6, 10)).not.toThrow();
        expect(() => operate(0.25, 1 / 3)).not.toThrow();
    });

    describe('throws if', () => {
        test.each([
            ['no args', () => operate()],
            ['only 1 arg', () => operate(1)],
            ['3 args', () => operate(1, 2, 3)],
        ])('%s provided', (_, call) => {
            expect(call).toThrow();
        });

        describe.each([
            ['missing'],
            ['undefined for', undefined],
            ['null for', null],
            ['string for', 'abc'],
            ['string number for', '123'],
            ['object for', {}],
        ])('%s', (_, argTypeValue) => {
            test.each([
                ['1st arg', () => operate(argTypeValue, 123)],
                ['2nd arg', () => operate(123, argTypeValue)],
                ['both args', () => operate(argTypeValue, argTypeValue)],
            ])('%s', (_, call) => {
                expect(call).toThrow();
            });
        });
    });

    test('returns a number', () => {
        expect(typeof operate(1, 2)).toBe('number');
        expect(typeof operate(-5.2, 142)).toBe('number');
        expect(typeof operate(9, 0)).toBe('number');
    });
});

describe('add', () => {
    test('returns sum of operands', () => {
        expect(calculator.add(1, 2)).toBe(3);
        expect(calculator.add(-1, 0)).toBe(-1);
        expect(calculator.add(8, 5)).toBe(13);
        expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
        expect(calculator.add(965, 472.3)).toBeCloseTo(1437.3);
        expect(calculator.add(-0, -0)).toBe(-0);
    });
});

describe('subtract', () => {
    test('returns difference of operands', () => {
        expect(calculator.subtract(1, 2)).toBe(-1);
        expect(calculator.subtract(-1, 0)).toBe(-1);
        expect(calculator.subtract(8, 5)).toBe(3);
        expect(calculator.subtract(0.1, 0.2)).toBeCloseTo(-0.1);
        expect(calculator.subtract(965, 472.3)).toBeCloseTo(492.7);
        expect(calculator.subtract(-0, 0)).toBe(-0);
    });
});

describe('multiply', () => {
    test('returns product of operands', () => {
        expect(calculator.multiply(1, 2)).toBe(2);
        expect(calculator.multiply(-1, 0)).toBe(-0);
        expect(calculator.multiply(8, 5)).toBe(40);
        expect(calculator.multiply(0.1, 0.2)).toBeCloseTo(0.02);
        expect(calculator.multiply(965, 472.3)).toBeCloseTo(455769.5);
        expect(calculator.multiply(-0, 0)).toBe(-0);
    });
});

describe('divide', () => {
    test('returns quotient of operands', () => {
        expect(calculator.divide(1, 2)).toBeCloseTo(0.5);
        expect(calculator.divide(1, 0)).toBe(Infinity);
        expect(calculator.divide(-1, 0)).toBe(-Infinity);
        expect(calculator.divide(8, 4)).toBe(2);
        expect(calculator.divide(0.1, 0.2)).toBeCloseTo(0.5);
        expect(calculator.divide(16.8, 3)).toBeCloseTo(5.6);
        expect(calculator.divide(0, 0)).toBe(NaN);
    });
});
