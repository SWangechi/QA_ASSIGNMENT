const { validatePassword } = require('./passwordValidation');

describe('Password Validation', () => {
    test('Validates a strong password', () => {
        expect(validatePassword('StrongPass123!')).toBe(true);
    });

    test('Throws an error for a password that is too short', () => {
        expect(() => validatePassword('Short1!')).toThrow("Password must be at least 8 characters long");
    });

    test('Throws an error for a password without an uppercase letter', () => {
        expect(() => validatePassword('weakpassword123!')).toThrow("Password must contain at least one uppercase letter");
    });

    test('Throws an error for a password without a lowercase letter', () => {
        expect(() => validatePassword('WEAKPASSWORD123!')).toThrow("Password must contain at least one lowercase letter");
    });

    test('Throws an error for a password without a number', () => {
        expect(() => validatePassword('WeakPassword!')).toThrow("Password must contain at least one number");
    });

    test('Throws an error for a password without a special character', () => {
        expect(() => validatePassword('WeakPassword123')).toThrow("Password must contain at least one special character");
    });
});