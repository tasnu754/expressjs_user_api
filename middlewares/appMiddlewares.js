const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");

const applyMiddlewares = (app) => {
  app.use(express.json());
  app.use(morgan("dev"));
  app.use(helmet());
};

module.exports = applyMiddlewares;
