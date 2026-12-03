const { readUsers, writeUsers, send } = require("./utils");

const deleteUser = (req, res, id) => {
  const users = readUsers();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return send(res, 404, { message: "User not found" });
  users.splice(index, 1);
  writeUsers(users);
  return send(res, 200, { message: "User deleted successfully" });
};

module.exports = deleteUser;
