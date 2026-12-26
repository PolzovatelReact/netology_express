import express from "express";
import { db } from "./db.js";
const app = express();

app.use(express.json());

app.get("/books", (req, res) => {
  res.json(db);
});
app.listen(3031, () => {
  console.log("http://localhost:3031");
});
