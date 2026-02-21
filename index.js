const express = require('express');

const connectDB = require('./src/config/db');

const movieRoutes = require ('./src/routes/movie.routes');

const server = express();

const PORT = 3000;

connectDB();

server.use(express.json());

const Movie = require('./src/models/movie');

server.use('/movies', movieRoutes);

server.use((err, req, res) => {
	console.log(err);
	return res.status(500).json({message: "Internal Server Error"})
});

server.listen(PORT, () => {
  console.log(`Server running in http://localhost:${PORT}/movies`);
});