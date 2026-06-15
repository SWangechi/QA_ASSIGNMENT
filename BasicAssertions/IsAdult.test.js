const test = require('node:test');
const {isAdult} = require('./IsAdult');

describe('Is Adult Function', () => {

    test('18 years old is an adult', () => {
        expect(isAdult(18)).toBe(true);
    });

    test('17 years old is not an adult', () => {
        expect(isAdult(17)).toBe(false);
    });

    test('25 years old is an adult', () => {
        expect(isAdult(25)).toBe(true);
    });

    test('0 years old is not an adult', () => {
        expect(isAdult(0)).toBe(false);
    });

});