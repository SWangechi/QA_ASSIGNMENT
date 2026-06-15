function isValidUsername(username) {
    return username.length >= 5 && username.length <= 20;
}
module.exports = { isValidUsername };