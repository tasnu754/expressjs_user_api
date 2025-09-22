const { Router } = require("express");
const { validateUser } = require("../middlewares/validators");
const {
  getUsers,
  getUserById,
  createUser,
  updateUserById,
  deleteUserById,
} = require("../Controllers/usersController");

const router = Router();

router.route("/").get(getUsers).post(validateUser, createUser);
router
  .route("/:id")
  .get(getUserById)
  .patch(updateUserById)
  .delete(deleteUserById);

module.exports = router;
