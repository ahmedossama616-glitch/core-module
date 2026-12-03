const { readUsers, writeUsers, send, getBody } = require("./utils");

const updateUser = async (req, res, id) => {
  const { name, age, email } = await getBody(req);
  const users = readUsers();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return send(res, 404, { message: "User not found" });
  if (email && users.some((user) => user.email === email && user.id !== id)) {
    return send(res, 409, { message: "Email already exists" });
  }
  if (name !== undefined) users[index].name = name;
  if (age !== undefined) users[index].age = age;
  if (email !== undefined) users[index].email = email;
  writeUsers(users);
  return send(res, 200, { message: "User updated successfully", user: users[index] });
};

module.exports = updateUser;
