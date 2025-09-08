import express from "express";

const app = express();

const PORT = process.env.port || 3300;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to goplace backend");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
