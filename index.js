const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.send("Приложение запущено");
});
app.listen(3030, () => {
  console.log("Сервер запущен");
});
