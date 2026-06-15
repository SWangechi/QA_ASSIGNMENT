const { reverseString } = require('./StringReversal');

describe('String Reversal Function', () => {

    test('Reverses a simple string', () => {
        expect(reverseString('hello')).toBe('olleh');
    });

    test('Reverses a string with spaces', () => {
        expect(reverseString('hello world')).toBe('dlrow olleh');
    });

    test('Reverses an empty string', () => {
        expect(reverseString('')).toBe('');
    });

});