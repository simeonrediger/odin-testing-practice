import caesarCipher from '../src/caesar-cipher.js';

describe('accepts string as 1st arg', () => {
    test.each([
        ["'abc'", 'abc'],
        ["'123'", '123'],
        ['empty string', ''],
    ])('%s', (_, string) => {
        expect(() => caesarCipher(string)).not.toThrow();
    });
});
