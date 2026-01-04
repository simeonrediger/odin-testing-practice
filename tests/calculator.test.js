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
