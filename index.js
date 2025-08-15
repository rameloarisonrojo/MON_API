const express = require("express");
const cors = require("cors");
const messageRoutes = require("./routes/messages");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

app.use("/api/messages", messageRoutes);

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});