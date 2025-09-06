const express = require('express');
const contacts = require('./routes/contactsRoutes');
const connectDB = require('./config/db');
const app = express();
app.use(express.json());
connectDB();

app.get('/', (req, res) => {
  res.json({message:"Contact Manager API is running"});
});


app.use('/api/contacts', contacts);


    






app.listen(5000, () => {
  console.log('Server is running on port 5000');
});