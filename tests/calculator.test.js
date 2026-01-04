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
])('%s throws for', (name, method) => {
    test.each([
        ['missing', () => method()],
        ['undefined', () => method(undefined, undefined)],
        ['null', () => method(null, null)],
        ['string', () => method('abc', '123')],
        ['string number', () => method('123', '456')],
        ['object', () => method({}, [])],
    ])('%s inputs', (subName, call) => {
        expect(call).toThrow();
    });

    test.each([
        ['2nd arg is missing', () => method(1)],
        ['1st arg is undefined', () => method(undefined, 1)],
        ['2nd arg is undefined', () => method(1, undefined)],
        ['1st arg is null', () => method(null, 1)],
        ['2nd arg is null', () => method(1, null)],
        ['1st arg is string', () => method('abc', 1)],
        ['2nd arg is string', () => method(1, 'abc')],
        ['1st arg is stringNumber', () => method('123', 1)],
        ['2nd arg is stringNumber', () => method(1, '123')],
        ['1st arg is object', () => method({}, 1)],
        ['2nd arg is object', () => method(1, {})],
    ])('%s inputs', (subName, call) => {
        expect(call).toThrow();
    });
});
