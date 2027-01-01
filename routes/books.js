import express from "express";
import { db } from "../db.js";
import { Book } from "../models/book.js";
import upload from "../middleware/upload.js";
const router = express.Router();

router.get("/", (req, res) => {
  if (db.length === 0) {
    return res.send("Нет книг");
  }
  res.json(db);
});

router.get("/:id", (req, res) => {
  const id = req.params.id;
  const operation = db.find((item) => item.id === id);
  if (db.length === 0) {
    return res.send("Такой книги нет в наличии");
  }

  res.json(operation);
});
router.post("/", upload.single("fileBook"), (req, res) => {
  const title = req.body.title;
  const description = req.body.description;
  const authors = req.body.authors;
  const favorite = req.body.favorite;
  const fileCover = req.body.fileCover;
  const fileName = req.body.fileName;
  const fileBook = req.file.path;
  const id = String(db.length + 1);

  const newOperation = new Book(
    id,
    title,
    description,
    authors,
    favorite,
    fileCover,
    fileName,
    fileBook,
  );

  db.push(newOperation);
  res.status(201).json(newOperation);
});

router.put("/:id", (req, res) => {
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

  operation.update(title, description, authors, favorite, fileCover, fileName);
  res.json(operation);
});
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  const index = db.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).send("Операция не найдена");
  }
  db.splice(index, 1);
  res.send("Операция удалена");
});
//Роут для скачивания
router.get(":id/download", (req, res) => {
  const id = req.params.id;
  const operation = db.find((item) => item.id === id);
  if (!operation) {
    return res.status(404).send("Книга не найдена");
  }
  if (!operation.fileBook) {
    return res.status(404).send("Файл книги отсутствует");
  }
  res.download(operation.fileBook);
});

export default router;
