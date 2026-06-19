const express = require("express");
const UserRouter = require("./Router/UserRouter");
const app = express();
const port = 4000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("server working");
});
app.use("/user", UserRouter);
app.listen(port, () => {
  console.log("server working");
});
