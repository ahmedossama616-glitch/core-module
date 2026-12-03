const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "users.json");

const readUsers = () => {
  if (!fs.existsSync(FILE)) return [];
  const raw = fs.readFileSync(FILE, "utf-8");
  return raw.trim() ? JSON.parse(raw) : [];
};

const writeUsers = (users) => {
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
};

const send = (res, status, body) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
};

const getBody = (req) =>
  new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });

module.exports = { readUsers, writeUsers, send, getBody };
