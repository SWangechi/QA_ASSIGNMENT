const { divide } = require('./division');

describe('Division Function', () => {
    test('Divides two numbers correctly', () => {
        expect(divide(10, 2)).toBe(5);
    });

    test('Throws an error when dividing by zero', () => {
        expect(() => divide(10, 0)).toThrow("Denominator cannot be zero");
    });
});