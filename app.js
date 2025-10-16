const express = require("express");
const data = require("./countries.json");
const app = express();
const port = 5000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/all", (req, res) => {
  res.json(data);
});

app.get("/country/:cca3", (req, res) => {
  let cca3 = req.params.cca3.toLowerCase();

  let foundCountry = data.find(country => country.cca3.toLowerCase() === cca3);

  if (foundCountry) {
    res.json(foundCountry);
  } else {
    res.status(404).send("Country not found!");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
