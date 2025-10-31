const express = require('express');
const cors = require('cors');
const data = require('./data');

const app = express();
app.use(cors()); // Enable CORS for frontend

app.get('/activities', (req, res) => {
    res.json(data);
});
app.get('/activities/:id', (req, res) => {
//----Dummy Method: Fare qualcosa di figo
    //res.json(data);
})

app.listen(3001, () => console.log('Server on http://localhost:3001'));