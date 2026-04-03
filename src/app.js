const express = require('express');
const cookieParser= require('cookie-parser');
const authRoutes= require('./routes/auth.routes');
const musicRoutes= require('./routes/music.routes');
const app = express();
app.use(express.json());
// to store data in req.body
app.use(cookieParser());
// to store data in cookies and read


app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);

module.exports = app;
