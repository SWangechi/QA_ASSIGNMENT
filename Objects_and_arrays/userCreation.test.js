const { createUser } = require('./userCreation');

describe('User Creation', () => {
    test('Creates a user with the correct name and email', () => {
        const user = createUser('John Doe', 'john.doe@example.com', 'password123', 'password123', 30);
        expect(user.name).toBe('John Doe');
        expect(user.email).toBe('john.doe@example.com');
        expect(user.password).toBe('password123');
        expect(user.confirmPassword).toBe('password123');
        expect(user.age).toBe(30);
    });
});