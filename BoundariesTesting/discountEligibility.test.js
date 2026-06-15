const{ qualifiesForDiscount } = require('./discountEligibility');

describe('Discount Eligibility Function', () => {
    test('Amount just below the threshold does not qualify', () => {
        expect(qualifiesForDiscount(999)).toBe(false);
    });

    test('Amount exactly at the threshold does not qualify', () => {
        expect(qualifiesForDiscount(1000)).toBe(false);
    });

    test('Amount just above the threshold qualifies', () => {
        expect(qualifiesForDiscount(1001)).toBe(true);
    });
});