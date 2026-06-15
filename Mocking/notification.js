function sendWelcomeEmail(emailService, user) {
    const subject = 'Welcome!';
    emailService.send(user.email, subject);
}
module.exports = { sendWelcomeEmail };