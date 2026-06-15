const { sendWelcomeEmail } = require('./notification');

describe('Notification Service', () => {

    test('send email', () => {

        const mockSend = jest.fn();

        const emailService = {
            send: mockSend
        };

        const user = {
            email:'john@gmail.com'
        };

        sendWelcomeEmail(emailService,user);

        expect(mockSend).toHaveBeenCalled();
        expect(mockSend).toHaveBeenCalledTimes(1);

        expect(mockSend)
            .toHaveBeenCalledWith(
                'john@gmail.com',
                'Welcome!'
            );
    });

});