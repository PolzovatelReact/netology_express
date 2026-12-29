const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  //   const { url } = req;
  //     res.json({ url });
  res.send("Приложение запущено");
});
module.exports = router;
