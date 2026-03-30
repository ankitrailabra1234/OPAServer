const express = require("express");
const bodyParser = require("body-parser");
const { generateToken, verifyToken } = require("./auth");
const { checkAccess } = require("./opaClient");

const app = express();
app.use(bodyParser.json());

// Dummy login
app.post("/login", (req, res) => {
  const { username } = req.body;

  let role = "user";
  if (username === "admin") role = "admin";
  if (username === "partner") role = "partner";

  const token = generateToken({ username, role });
  res.json({ token });
});

// Protected route
app.post("/can-access", verifyToken, async (req, res) => {
  const { action } = req.body;

  const allowed = await checkAccess(req.user, action);

  res.json({ allowed });
});

app.listen(5000, () => console.log("Backend running on 5000"));