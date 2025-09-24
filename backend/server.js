require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRouter = require('./routes/auth');
const placesRouter = require('./routes/places');

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Mongo connected'))
  .catch(err => console.error('Mongo error', err));

app.use('/api/auth', authRouter);
app.use('/api/places', placesRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log('Server listening', port));