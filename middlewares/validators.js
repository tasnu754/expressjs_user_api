const validateUser = (req, res, next) => {
  const { id, name, city } = req.body;
  const err = [];
  if (!id) err.push("Id required");
  if (!name) err.push("Name required");
  if (!city) err.push("City required");

  if (err?.length > 0) {
    return res.status(400).json({
      message: "Validation Error",
      err,
    });
  }

  next();
};

module.exports = { validateUser };
