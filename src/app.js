const express = require("express");
const app = express();
const todoRouter = require("./routers/todo.router");

// Middleware
app.use(express.json());

app.use("/todos", todoRouter);

module.exports = app;
