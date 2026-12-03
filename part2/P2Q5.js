const { readUsers, send } = require("./utils");

const getUserById = (req, res, id) => {
  const user = readUsers().find((item) => item.id === id);
  if (!user) return send(res, 404, { message: "User not found" });
  return send(res, 200, user);
};

module.exports = getUserById;
