function createUser(name, email, password, confirmPassword, age) {
    return {
        name: name,
        email: email,
        password: password,
        confirmPassword: confirmPassword,
        age: age
    };
}

module.exports = { createUser };