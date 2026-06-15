const { getUsers } = require('./apiCall');

describe('API Call', () => {

    test('returns mocked users', async () => {

        const mockUsers = [
            {id:1,name:'John'},
            {id:2,name:'Mary'}
        ];

        const api = {
            fetchUsers: jest.fn().mockResolvedValue(mockUsers)
        };

        const result = await getUsers(api);

        expect(result).toEqual(mockUsers);

        expect(api.fetchUsers)
            .toHaveBeenCalledTimes(1);

    });

});