
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let products = [
    { id: 1, name: "Tomato", price: 30 },
    { id: 2, name: "Potato", price: 25 }
];

app.get("/api/health", (req, res) => {
    res.json({ message: "API Working Successfully" });
});

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.post("/api/products", (req, res) => {
    const { name, price } = req.body;

    if (!name || price == null || !Number.isFinite(Number(price)) || Number(price) <= 0) {
        return res.status(400).json({ message: "Invalid product details" });
    }

    const product = {
        id: Date.now(),
        name,
        price: Number(price)
    };

    products.push(product);
    res.status(201).json(product);
});

app.put("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    product.name = req.body.name ?? product.name;
    product.price = req.body.price ?? product.price;

    res.json(product);
});

app.delete("/api/products/:id", (req, res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    products.splice(index, 1);
    res.json({ message: "Product deleted" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
