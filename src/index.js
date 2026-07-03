const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

app.set("port", port);
app.set("json spaces", 2);

app.use(morgan("dev"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({ title: "Hola mundo" });
});

app.post("/sumar", (req, res) => {
  const { num1, num2 } = req.body;

  if (num1 === undefined || num2 === undefined || num1 === "" || num2 === "") {
    return res.status(400).json({ error: "Faltan números para sumar" });
  }

  const first = Number(num1);
  const second = Number(num2);

  if (Number.isNaN(first) || Number.isNaN(second)) {
    return res.status(400).json({ error: "Debes enviar números válidos" });
  }

  const resultado = first + second;
  res.json({ resultado });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
