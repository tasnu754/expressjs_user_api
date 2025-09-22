const { getUsersFromFile, saveUserInFile } = require("../utils/db");

const getUsers = (req, res) => {
  try {
    const users = getUsersFromFile("./users.json");
    res.json(users);
  } catch (err) {
    res.status(400).json({
      message: "Bad Request",
    });
  }
};

const getUserById = (req, res) => {
  try {
    const { id } = req.params;
    const users = getUsersFromFile("./users.json");
    const user = users?.find((u) => u.id == id);
    if (!user) {
      return res.status(400).json({
        message: "No user with this id",
      });
    }
    res.json(user);
  } catch (err) {
    res.status(400).json({
      message: "Bad Request",
    });
  }
};

const createUser = (req, res) => {
  try {
    const newUser = req.body;
    if (!newUser) {
      return res.status(400).json({
        message: "User data not given",
      });
    }
    const users = getUsersFromFile("./users.json");
    if (users?.find((u) => u.id == newUser.id)) {
      return res.status(400).json({
        message: "User id already defined",
      });
    }
    users.push(newUser);
    saveUserInFile("./users.json", users);
    res.status(200).json({
      message: "User Added sucessfully",
    });
  } catch (err) {
    console.log(err);
    res.status(400).json({
      message: "User Not Added, there is an error",
    });
  }
};

const updateUserById = (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const users = getUsersFromFile("./users.json");

    const user = users?.find((u) => u.id == id);
    if (!user) {
      return res.status(400).json({
        message: "No user with this id",
      });
    }
    const updatedUserlist = users?.map((u) => {
      if (u.id == id) {
        return {
          ...user,
          ...data,
        };
      }
      return u;
    });
    saveUserInFile("./users.json", updatedUserlist);
    res.status(200).json({
      message: "User updated sucessfully",
    });
  } catch (err) {
    res.status(400).json({
      message: "Error",
      err,
    });
  }
};

const deleteUserById = (req, res) => {
  const { id } = req.params;
  const users = getUsersFromFile("./users.json");

  const user = users?.find((u) => u.id == id);
  if (!user) {
    return res.status(400).json({
      message: "No user with this id",
    });
  }

  const updatedUsers = users?.filter((u) => String(u.id) !== String(id));
  saveUserInFile("./users.json", updatedUsers);
  res.status(200).json({
    message: "User deleted sucessfully",
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUserById,
  deleteUserById,
};
