const { isValidUsername } = require('./UsernameValidation');

describe('Username Validation', () => {

    test('4 characters', () => {
        expect(isValidUsername('John')).toBe(false);
    });

    test('5 characters', () => {
        expect(isValidUsername('James')).toBe(true);
    });

    test('6 characters', () => {
        expect(isValidUsername('Samuel')).toBe(true);
    });

});