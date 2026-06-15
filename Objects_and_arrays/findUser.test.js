const { findUser } = require('./findUser');

describe('Find User', () => {
    test('Finds a user by email, id, and name', () => {
        const users = [
            { email: 'john.doe@example.com', id: 1, name: 'John Doe' },
            { email: 'jane.smith@example.com', id: 2, name: 'Jane Smith' }
        ];
        const user = findUser(users, 'john.doe@example.com', 1, 'John Doe');
        expect(user).toEqual({ email: 'john.doe@example.com', id: 1, name: 'John Doe' });
    });
});