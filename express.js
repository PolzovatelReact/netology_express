import express from "express";
import { db, users } from "./db.js";
import { Book } from "./models/book.js";
const app = express();

app.use(express.json());
app.post("/api/user/login", (req, res) => {
  const mail = req.body.mail;

  console.log("Тело запроса:", req.body);
  console.log("Почта:", mail);
  const user = {
    id: String(users.length + 1),
    mail: mail,
  };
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
app.get("/books", (req, res) => {
  if (db.length === 0) {
    return res.send("Нет книг");
  }
  res.json(db);
});
app.get("/api/books/:id", (req, res) => {
  const id = req.params.id;
  const operation = db.find((item) => item.id === id);
  if (db.length === 0) {
    return res.send("Такой книги нет в наличии");
  }

  res.json(operation);
});
app.post("/api/books", (req, res) => {
  const title = req.body.title;
  const description = req.body.description;
  const authors = req.body.authors;
  const favorite = req.body.favorite;
  const fileCover = req.body.fileCover;
  const fileName = req.body.fileName;
  const id = String(db.length + 1);
  // const newOperation = {
  //   id: String(db.length + 1),
  //   title: title,
  //   description: description,
  //   authors: authors,
  //   favorite: favorite,
  //   fileCover: fileCover,
  //   fileName: fileName,
  // };
  const newOperation = new Book(
    id,
    title,
    description,
    authors,
    favorite,
    fileCover,
    fileName,
  );

  db.push(newOperation);
  res.status(201).json(newOperation);
});

app.put("/api/books/:id", (req, res) => {
  const id = req.params.id;

  const title = req.body.title;
  const description = req.body.description;
  const authors = req.body.authors;
  const favorite = req.body.favorite;
  const fileCover = req.body.fileCover;
  const fileName = req.body.fileName;

  const operation = db.find((item) => String(item.id) === id);

  if (!operation) {
    return res.status(404).send("Книга не найдена");
  }

  // operation.title = title;
  // operation.description = description;
  // operation.authors = authors;
  // operation.favorite = favorite;
  // operation.fileCover = fileCover;
  // operation.fileName = fileName;
  operation.update(title, description, authors, favorite, fileCover, fileName);
  res.json(operation);
});
app.delete("/api/books/:id", (req, res) => {
  const id = req.params.id;
  const index = db.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).send("Операция не найдена");
  }
  db.splice(index, 1);
  res.send("Операция удалена");
});
app.listen(3031, () => {
  console.log("http://localhost:3031");
});
