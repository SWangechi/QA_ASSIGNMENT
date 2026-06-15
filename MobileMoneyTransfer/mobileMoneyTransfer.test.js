const { transfer } = require('./mobileMoneyTransfer');

describe('Mobile Money Transfer', () => {

    test('successful transfer', () => {
        expect(transfer(1000,100)).toBe(900);
    });

    test('minimum transfer', () => {
        expect(transfer(1000,10)).toBe(990);
    });

    test('below minimum', () => {
        expect(() => transfer(1000,9))
            .toThrow('Minimum transfer is 10');
    });

    test('insufficient balance', () => {
        expect(() => transfer(100,200))
            .toThrow('Insufficient balance');
    });

    test('transfer entire balance', () => {
        expect(transfer(1000,1000)).toBe(0);
    });

    test('transfer balance minus 1', () => {
        expect(transfer(1000,999)).toBe(1);
    });

});