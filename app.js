const express = require("express");
const app = express();

app.get("/jogos", (req, res) => {
  const usuarios = [
      { id: 1, nome: "Minecraft", genero:"Sandbox", ano: 2011 },
      { id: 2, nome: "The Witcher 3: Wild Hunt", genero:"RPG de ação", ano: 2015 },
      { id: 3, nome: "Grand Theft Auto V", genero:"Ação e aventura", ano: 2013 },
      { id: 4, nome: "Among Us", genero:"Social deduction / Multiplayer", ano: 2018 },
      { id: 5, nome: "Red Dead Redemption 2", genero:"Ação e aventura", ano: 2018 },
   ];
  res.json(usuarios);
});

app.use(
   express.static("public")
);

app.listen(3000);
