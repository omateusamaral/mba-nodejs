const express = require(`express`);

const app = express();
app.use(express.json());

const users = [];

app.post(`/`, (req, res) => {
  const name = req.body.name;
  const email = req.body.email;

  users.push({ name, email });
  res.status(201).json(users.at(-1));
});

app.get(`/`, (req, res) => {
  res.json({
    users,
  });
});

app.get(`/:email`, (req, res) => {
  const email = req.params.email;
  const user = users.find((u) => u.email === email);

  res.json(user);
});

app.delete(`/:email`, (req, res) => {
  const email = req.params.email;
  const index = users.findIndex((u) => u.email === email);
  if (index !== -1) {
    const deletedUser = users.splice(index, 1);
    res.json(deletedUser[0]);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

app.listen(3002, () => {
  console.log("Server is running on port 3002");
});
