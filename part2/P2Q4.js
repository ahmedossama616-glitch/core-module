const { readUsers, send } = require("./utils");

const getUsers = (req, res) => send(res, 200, readUsers());

module.exports = getUsers;
