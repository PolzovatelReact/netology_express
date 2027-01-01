import express, { request } from "express";
import { db, users } from "./db.js";
import { Book } from "./models/book.js";
import { User } from "./models/user.js";
import booksRouter from "./routes/books.js";
import usersRouter from "./routes/users.js";
// const logger = require("./middleware/logger");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Главная страница");
});

//Роутинг пользователей
app.use("/api/user/login", usersRouter);
app.use("/api/user", usersRouter);

//Роутинг книг
app.use("/api/books", booksRouter);
app.use("/api/books/:id", booksRouter);
app.use("/api/books", booksRouter);
app.use("/api/books/:id", booksRouter);
app.use("/api/books/:id/download", booksRouter);

app.listen(3031, () => {
  console.log("http://localhost:3031");
});
