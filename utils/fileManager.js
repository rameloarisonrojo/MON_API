// utils/fileManager.js
const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "../db.json");

function saveMessagesToFile(messages) {
    const data = { messages };
    fs.writeFile(dbPath, JSON.stringify(data, null, 2), (err) => {
        if(err) {
            console.error("Erreur d'écriture dans db.json : ", err);
        } else {
            console.log("Données enregistrées dans db.json");
        }
    });
}

function loadMessagesFromFile() {
  try {
    const data = fs.readFileSync(dbPath, "utf-8");
    const parsed = JSON.parse(data);
    return parsed.messages || [];
  } catch (err) {
    console.error("Erreur de lecture ou de parsing de db.json : ", err);
    return [];
  }
}

module.exports = {
  saveMessagesToFile,
  loadMessagesFromFile
};
