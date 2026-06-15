const { registerUser } = require('./registerUser');

describe('Register User', () => {

    test('valid user', () => {

        expect(
            registerUser(
                'John',
                'john@gmail.com',
                25
            )
        ).toEqual({
            name:'John',
            email:'john@gmail.com',
            age:25
        });

    });

    test('missing name', () => {
        expect(() =>
            registerUser(
                '',
                'john@gmail.com',
                25
            )
        ).toThrow('Name required');
    });

    test('invalid email', () => {
        expect(() =>
            registerUser(
                'John',
                'johngmail.com',
                25
            )
        ).toThrow('Invalid email');
    });

    test('age below 18', () => {
        expect(() =>
            registerUser(
                'John',
                'john@gmail.com',
                17
            )
        ).toThrow('Must be 18 or older');
    });

    test('age exactly 18', () => {
        expect(
            registerUser(
                'John',
                'john@gmail.com',
                18
            )
        ).toEqual({
            name:'John',
            email:'john@gmail.com',
            age:18
        });
    });

    test('age 19', () => {
        expect(
            registerUser(
                'John',
                'john@gmail.com',
                19
            )
        ).toEqual({
            name:'John',
            email:'john@gmail.com',
            age:19
        });
    });

});