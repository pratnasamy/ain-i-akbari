const express = require("express");
const app = express();

app.use(express.static("."));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Running at http://localhost:${process.env.PORT || 3000}`);
});
