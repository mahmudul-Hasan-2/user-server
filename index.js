const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 8000;

const users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
  { id: 4, name: "David", email: "david@example.com" },
];

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.writeHead(200, { "Content-Type": "text-plain" });
  res.end("Welcome to the User API! Use /users to get the list of users.");
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/users", (req, res) => {
  const newUser = req.body;
  newUser.id = users.length + 1; // Simple ID assignment

  users.push(newUser);

  res.send({
    success: true,
    data: newUser,
    message: "User created successfully.",
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
