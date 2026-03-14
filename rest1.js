import express from 'express';
const app = express();
app.use(express.json());
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/crud');

const productSchema = new mongoose.Schema({
    name: String,
    price: Number
});

const Product = mongoose.model('Product', productSchema);

app.get('/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

app.post('/products', async (req, res) => {
    let data = await Product.insertOne(req.body);
    res.send(data);
});

app.put('products/:id', async (req, res) => {
    let data = await Product.updateOne({_id: req.params.id}, {$set: req.body});
    res.send(data);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});







