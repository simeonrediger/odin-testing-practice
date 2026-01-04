import calculator from '../src/calculator.js';

test.each([
    ['add', calculator.add],
    ['subtract', calculator.subtract],
    ['multiply', calculator.multiply],
    ['divide', calculator.divide],
])('has %s property', (name, property) => {
    expect(property).toBeDefined();
});

test.each([
    ['add', calculator.add],
    ['subtract', calculator.subtract],
    ['multiply', calculator.multiply],
    ['divide', calculator.divide],
])('%s is a method', (name, property) => {
    expect(typeof property).toBe('function');
});

test.each([
    ['add', calculator.add],
    ['subtract', calculator.subtract],
    ['multiply', calculator.multiply],
    ['divide', calculator.divide],
])('%s accepts two numbers', (name, method) => {
    expect(() => method(1, 2)).not.toThrow();
    expect(() => method(-6, 10)).not.toThrow();
    expect(() => method(0.25, 1 / 3)).not.toThrow();
});

describe.each([
    ['add', calculator.add],
    ['subtract', calculator.subtract],
    ['multiply', calculator.multiply],
    ['divide', calculator.divide],
])('%s throws if', (name, method) => {
    test.each([
        ['no args', () => method()],
        ['only 1 arg', () => method(1)],
        ['3 args', () => method(1, 2, 3)],
    ])('%s provided', (subName, call) => {
        expect(call).toThrow();
    });

    describe.each([
        ['missing'],
        ['undefined for', undefined],
        ['null for', null],
        ['string for', 'abc'],
        ['string number for', '123'],
        ['object for', {}],
    ])('%s', (argTypePrefix, argTypeValue) => {
        test.each([
            ['1st arg', () => method(argTypeValue, 123)],
            ['2nd arg', () => method(123, argTypeValue)],
            ['both args', () => method(argTypeValue, argTypeValue)],
        ])('%s', (whichArg, call) => {
            expect(call).toThrow();
        });
    });
});
