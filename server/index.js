require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const projecetRoute = require("./routes/project.route");

app.use(cors());
app.use(express.json());

app.use("/api/project", projecetRoute);
app.listen(9000, () => {
  console.log(" server started at port 9000 ");
});
