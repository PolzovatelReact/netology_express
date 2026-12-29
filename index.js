const express = require("express");
const app = express();
const logger = require("./middleware/logger");
const indexRouter = require("./routes/index");

app.use("/", indexRouter);

// app.get("/", (req, res) => {
//   res.send("Приложение запущено");
// });
app.listen(3030, () => {
  console.log("Сервер запущен");
});
