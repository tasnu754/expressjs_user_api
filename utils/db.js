const fs = require("fs");

const getUsersFromFile = (path) => {
  return JSON.parse(fs.readFileSync(path, "utf-8"));
};

const saveUserInFile = (path, users) => {
  fs.writeFileSync("./users.json", JSON.stringify(users));
};

module.exports = { getUsersFromFile, saveUserInFile };
