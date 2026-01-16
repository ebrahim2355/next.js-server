const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let items = [
    {
        "id": "1",
        "name": "MacBook Pro 14”",
        "description": "Powerful laptop with M-series chip, ideal for developers and creators.",
        "price": 1999,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
        "id": "2",
        "name": "iPhone 15 Pro",
        "description": "Latest iPhone with advanced camera and performance.",
        "price": 1199,
        "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569"
    },
    {
        "id": "3",
        "name": "Sony WH-1000XM5",
        "description": "Industry-leading noise cancelling wireless headphones.",
        "price": 399,
        "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb"
    }
]

/* GET all items */
app.get("/items", (req, res) => {
    res.json(items);
});

app.get("/items/:id", (req, res) => {
  const item = items.find(i => i.id === req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.json(item);
});

/* ADD new item */
app.post("/items", (req, res) => {
    const { name, description, price, image } = req.body;

    if (!name || !description || !price) {
        return res.status(400).json({ message: "Missing fields" });
    }

    const newItem = {
        id: Date.now().toString(),
        name,
        description,
        price,
        image,
    };

    items.push(newItem);
    res.status(201).json(newItem);
});

app.listen(5000, () => {
    console.log("Express server running on http://localhost:5000");
});

