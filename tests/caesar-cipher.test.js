import caesarCipher from '../src/caesar-cipher.js';

describe('accepts string as 1st arg', () => {
    test.each(['abc', '123', ''])("'%s'", string => {
        expect(() => caesarCipher(string, 1)).not.toThrow();
    });
});

describe('throws if 1st arg is not a string', () => {
    test('missing', () => {
        expect(() => caesarCipher()).toThrow();
    });

    test.each([
        ['undefined', undefined],
        ['null', null],
        ['boolean', true],
        ['number', 1],
        ['object', { abc: 'abc' }],
        ['array', ['abc']],
        ['function', () => 'abc'],
    ])('%s', (_, value) => {
        expect(() => caesarCipher(value, 1)).toThrow();
    });
});

describe('accepts integer as 2nd arg', () => {
    test.each([1, 0, -1, 540])('%i', integer => {
        expect(() => caesarCipher('abc', integer)).not.toThrow();
    });
});

describe('throws if 2nd arg is not an integer', () => {
    test('missing', () => {
        expect(() => caesarCipher('abc')).toThrow();
    });

    test.each([
        ['undefined', undefined],
        ['null', null],
        ['boolean', true],
        ['string', '3'],
        ['object', { shift: 1 }],
        ['array', [1]],
        ['function', () => 1],
        ['non-integer number', 1.5],
    ])('%s', (_, value) => {
        expect(() => caesarCipher('abc', value)).toThrow();
    });
});

describe('throws if fewer or more than 2 args are provided', () => {
    test.each([
        ['0 args', () => caesarCipher()],
        ['1 arg', () => caesarCipher('abc')],
        ['3 args with extra string', () => caesarCipher('abc', 1, 'abc')],
        ['3 args with extra integer', () => caesarCipher('abc', 1, 1)],
    ])('%s', (_, call) => {
        expect(call).toThrow();
    });
});

describe('returns same-length string', () => {
    describe.each([
        'abc',
        'a',
        'abc123',
        'aBcDeFgHiJkLmNoPqRsTuVwXyZ',
        'The quick brown fox jumps over the lazy dog.',
        '',
        `asF^AS86tf;1[]128hf"dshd'asDdaSads`,
    ])("'%s'", string => {
        test.each([1, 5, 0, -3, 26, 31])(`'${string}' with shift %i`, shift => {
            expect(caesarCipher(string, shift).length).toBe(string.length);
        });
    });
});
