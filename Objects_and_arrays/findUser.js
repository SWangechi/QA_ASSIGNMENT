function findUser(users, email, id, name) {
    return users.find(user => user.email === email && user.id === id && user.name === name);
}

module.exports = { findUser };