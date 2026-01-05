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

describe('returns correct text', () => {
    test.each([
        ['abc', 0, 'abc'],
        ['abc', 1, 'bcd'],
        ['abc', 15, 'pqr'],
        ['abc', -1, 'zab'],
        ['abc', 26, 'abc'],
        ['abc', -26, 'abc'],
        ['abc', 87, 'jkl'],
        ['abc', -134, 'wxy'],
        ['a', 5, 'f'],
        ['A', -5, 'V'],
        ['aA', 10, 'kK'],
        ['Aa', -10, 'Qq'],
        ['abc123', 17, 'rst123'],
        ['aBcDeFgHiJkLmNoPqRsTuVwXyZ', 3, 'dEfGhIjKlMnOpQrStUvWxYzAbC'],
        ['AbCdEfGhIjKlMnOpQrStUvWxYz', -3, 'XyZaBcDeFgHiJkLmNoPqRsTuVw'],
        ['', 0, ''],
        ['', 12, ''],
        [`asF^AS8 6tf;1[]1hf" dJV'as ds`, -1, `zrE^ZR8 6se;1[]1ge" cIU'zr cr`],
        ['The quick brown fox...', 7, 'Aol xbpjr iyvdu mve...'],
        [
            'Waltz, bad nymph, for quick jigs vex.',
            -9,
            'Nrckq, sru epdgy, wfi hlztb azxj mvo.',
        ],
    ])("'%s' with shift %i", (string, shift, expectation) => {
        expect(caesarCipher(string, shift)).toBe(expectation);
    });
});
