const express = require('express');
const app = express();


app.get('/hitung', (req, res) => {
    const a = 5;
    const b = 5;
    const hasil = a + b; 
    
    res.status(200).json({ total: hasil });
});

module.exports = app;