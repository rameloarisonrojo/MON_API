// routes/messages.js
const express = require("express");
const router = express.Router();
const { saveMessagesToFile, loadMessagesFromFile } = require("../utils/fileManager");

let messages = loadMessagesFromFile();

console.log("Messages chargés depuis db.json : ", messages);

router.get("/", (req, res) => {
  res.json(messages);
});

router.post("/", (req, res) => {
  const message = {
    id: Date.now(),
    author: req.body.author || 'Anonyme',
    text: req.body.text
  };
  messages.push(message);
  saveMessagesToFile(messages);
  res.status(201).json(message);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = messages.findIndex((m) => m.id === id);

  if (index !== -1) {
    messages[index] = { ...messages[index], ...req.body };
    saveMessagesToFile(messages);
    res.json(messages[index]);
  } else {
    res.status(404).json({ error: "Message non trouvé" });
  }
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  messages = messages.filter((m) => m.id !== id);
  saveMessagesToFile(messages);
  res.status(204).end();
});

router.delete("/", (req, res) => {
  messages = [];
  saveMessagesToFile(messages);
  res.status(200).json({ message: "Tous les messages ont été supprimés." });
});

module.exports = router;
