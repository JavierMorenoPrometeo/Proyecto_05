const express = require('express');

const { getAllMovies, getMovieById, getMovieByTitle, getMovieByGenre, getMovieByYear, createMovie, deleteMovie, updateMovie } = require('../controllers/movies.controllers');

const router = express.Router();

router.get("/", getAllMovies);
router.get("/:id", getMovieById);
router.get("/title/:title", getMovieByTitle);
router.get("/genre/:genre", getMovieByGenre);
router.get("/year/:year", getMovieByYear);
router.post("/", createMovie);
router.delete("/:id", deleteMovie);
router.put("/:id", updateMovie);

module.exports = router