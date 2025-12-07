import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/main.html");
});

app.get("/yourLocation", (req, res) => {
  res.sendFile(__dirname + "/location.html");
});

app.get("/map", (req, res) => {
  res.sendFile(__dirname + "/map.html");
});

app.get("/cities", (req, res) => {
  res.sendFile(__dirname + "/cities.html");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
