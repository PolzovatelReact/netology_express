import express, { request } from "express";
import { db, users } from "./db.js";
import { Book } from "./models/book.js";
import { User } from "./models/user.js";
import booksRouter from "./routes/books.js";
// const logger = require("./middleware/logger");

const app = express();

app.use(express.json());
app.post("/api/user/login", (req, res) => {
  const mail = req.body.mail;

  console.log("Тело запроса:", req.body);
  console.log("Почта:", mail);
  const id = String(users.length + 1);

  const user = new User(id, mail);

  users.push(user);
  console.log("Массив пользователей:", users);
  res.status(201).json(user);
});

app.get("/api/user", (req, res) => {
  res.json(users);
});

app.get("/", (req, res) => {
  res.send("Главная страница");
});
app.use("/api/books", booksRouter);
app.use("/api/books/:id", booksRouter);
app.use("/api/books", booksRouter);
app.use("/api/books/:id", booksRouter);
app.use("/api/books/:id", booksRouter);

app.listen(3031, () => {
  console.log("http://localhost:3031");
});
