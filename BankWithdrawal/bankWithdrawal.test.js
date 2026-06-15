const { withdraw } = require('./bankWithdrawal');

describe('Bank Withdrawal', () => {

    test('withdraw 100 from 500', () => {
        expect(withdraw(500,100)).toBe(400);
    });

    test('withdraw more than balance', () => {
        expect(() => withdraw(500,600))
            .toThrow('Insufficient funds');
    });

    test('withdraw 0', () => {
        expect(() => withdraw(500,0))
            .toThrow('Invalid amount');
    });

    test('withdraw negative amount', () => {
        expect(() => withdraw(500,-50))
            .toThrow('Invalid amount');
    });

    test('withdraw full balance', () => {
        expect(withdraw(500,500)).toBe(0);
    });

    test('withdraw 1', () => {
        expect(withdraw(500,1)).toBe(499);
    });

    test('withdraw balance minus 1', () => {
        expect(withdraw(500,499)).toBe(1);
    });

});