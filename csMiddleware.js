const express = require('express');
const app = express();


const adminVerification = (req, res, next) => {
    const isAdmin = false; 
    if (isAdmin) {
        res.status(200).send('Admin verified');
        next();
    } else {
        res.status(403).send('Access denied. Admins only.');
    }
};

app.use('/admin', adminVerification);

app.get('/admin/dashboard', (req, res) => {
    res.send('hello world');
});

app.listen(3000, () => console.log('Server running on port 3000 ✅'));