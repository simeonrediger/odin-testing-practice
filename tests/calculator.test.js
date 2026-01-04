import calculator from '../src/calculator.js';

test.each([
    ['add', calculator.add],
    ['subtract', calculator.subtract],
    ['multiply', calculator.multiply],
    ['divide', calculator.divide],
])('has %s property', (name, property) => {
    expect(property).toBeDefined();
});
