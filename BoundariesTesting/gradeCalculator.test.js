const { getGrade } = require('./gradeCalculator');

describe('Grade Calculator', () => {

    test('59 => F', () => {
        expect(getGrade(59)).toBe('F');
    });

    test('60 => C', () => {
        expect(getGrade(60)).toBe('C');
    });

    test('69 => C', () => {
        expect(getGrade(69)).toBe('C');
    });

    test('70 => B', () => {
        expect(getGrade(70)).toBe('B');
    });

    test('79 => B', () => {
        expect(getGrade(79)).toBe('B');
    });

    test('80 => A', () => {
        expect(getGrade(80)).toBe('A');
    });

});