import express from "express";
import { users } from "../db.js";
import { User } from "../models/user.js";
const router = express.Router();
router.post("/", (req, res) => {
  const mail = req.body.mail;

  console.log("Тело запроса:", req.body);
  console.log("Почта:", mail);
  const id = String(users.length + 1);

  const user = new User(id, mail);

  users.push(user);
  console.log("Массив пользователей:", users);
  res.status(201).json(user);
});

router.get("/", (req, res) => {
  res.json(users);
});

export default router;
