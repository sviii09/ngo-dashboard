const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let submissions = [];

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/submit", (req, res) => {

  submissions.push(req.body);

  console.log(submissions);

  res.json({
    message: "Data received successfully",
  });

});

app.get("/submissions", (req, res) => {

  res.json(submissions);

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});