const express = require("express");
const usersRouter = require("./routes/userRoutes");
const applyMiddlewares = require("./middlewares/appMiddlewares");

const app = express();

const PORT = process.env.PORT || 8080;

applyMiddlewares(app);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Tasnuva's api app",
  });
});

app.use("/api/v1/users", usersRouter);

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
