const { readUsers, writeUsers, send, getBody } = require("./utils");

const addUser = async (req, res) => {
  const { name, age, email } = await getBody(req);
  if (!name || !email) {
    return send(res, 400, { message: "name and email are required" });
  }
  const users = readUsers();
  if (users.some((user) => user.email === email)) {
    return send(res, 409, { message: "Email already exists" });
  }
  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    age,
    email,
  };
  users.push(newUser);
  writeUsers(users);
  return send(res, 201, { message: "User added successfully", user: newUser });
};

module.exports = addUser;
