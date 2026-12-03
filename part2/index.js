const http = require("http");
const { send } = require("./utils");
const addUser = require("./P2Q1");
const updateUser = require("./P2Q2");
const deleteUser = require("./P2Q3");
const getUsers = require("./P2Q4");
const getUserById = require("./P2Q5");

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const { method } = req;
  const parts = req.url.split("?")[0].split("/").filter(Boolean);

  if (parts[0] !== "user" || parts.length > 2) {
    return send(res, 404, { message: "Not found" });
  }

  const id = parts[1] !== undefined ? Number(parts[1]) : null;

  try {
    if (method === "POST" && parts.length === 1) return await addUser(req, res);
    if (method === "PATCH" && parts.length === 2) return await updateUser(req, res, id);
    if (method === "DELETE" && parts.length === 2) return deleteUser(req, res, id);
    if (method === "GET" && parts.length === 1) return getUsers(req, res);
    if (method === "GET" && parts.length === 2) return getUserById(req, res, id);
    return send(res, 405, { message: "Method not allowed" });
  } catch (err) {
    return send(res, 400, { message: "Invalid request body" });
  }
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
