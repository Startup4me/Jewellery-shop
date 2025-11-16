const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/images", express.static("images"));

const products = [
  {
    id: 1,
    name: "Diamond Necklace",
    price: 2500,
    img: "http://localhost:5000/images/Diamond-Necklace.png"
  },
  {
    id: 2,
    name: "Gold Earrings",
    price: 1200,
    img: "http://localhost:5000/images/Gold-Earrings.png"
  },
  {
    id: 3,
    name: "Silver Bracelet",
    price: 800,
    img: "http://localhost:5000/images/Silver-Bracelet.png"
  }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/checkout", (req, res) => {
  const { cart } = req.body;
  res.json({
    success: true,
    message: "Payment completed!",
    purchased: cart
  });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
