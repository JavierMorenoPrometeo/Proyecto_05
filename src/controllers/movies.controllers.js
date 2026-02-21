const Movie = require ('../models/movie');

const getAllMovies = async (req, res) => {
	try {
		const movies = await Movie.find();
		return res.status(200).json(movies)
	} catch (err) {
		return res.status(500).json(err);
	}
};

const getMovieById = async (req, res) => {
	const id = req.params.id;
	try {
		const movie = await Movie.findById(id);
		if (movie) {
			return res.status(200).json(movie);
		} else {
			return res.status(404).json('No movie found by this id');
		}
	} catch (err) {
		return res.status(500).json(err);
	}
};

const getMovieByTitle = async (req, res) => {
	const {title} = req.params;

	try {
		const movieByTitle = await Movie.find({ title });
		return res.status(200).json(movieByTitle);
	} catch (err) {
		return res.status(500).json(err);
	}
};
const getMovieByGenre = async (req, res) => {
	const {genre} = req.params;

	try {
		const movieByGenre = await Movie.find({ genre });
		return res.status(200).json(movieByGenre);
	} catch (err) {
		return res.status(500).json(err);
	}
};

const getMovieByYear = async (req, res) => {
	const {year} = req.params;

	try {
		const movieByYear = await Movie.find({ year: {$gt:year} });
		return res.status(200).json(movieByYear);
	} catch (err) {
		return res.status(500).json(err);
	}
};

const createMovie = async (req, res) => {
	try {
		const newMovie = new Movie(req.body);
		const createdMovie = await newMovie.save();
		return res.status(201).json(createdMovie);
	} catch (error) {
		return res.status(500).json(error);
	}
}

const deleteMovie = async (req, res) => {
	const { id } = req.params;
	try {
		const movie = await Movie.findByIdAndDelete(id);
		if (!movie) { 
			return res.status(404).json("Pelicula no encontrada");
		}
		return res.status(200).json({
			message: "Pelicula borrada"
		})
	} catch (error) {
		return res.status(500).json(error);
	}
};

const updateMovie = async (req, res) => {
	const { id } = req.params;
	try {
		const updated = await Movie.findByIdAndUpdate(id, req.body, {
			new: true,
			runValidators: true,
		});
		if (!updated) { 
			return res.status(404).json("Pelicula no encontrada");
		}
		return res.status(200).json(updated);
	} catch (error) {
		return res.status(500).json(error);
	}
};

module.exports = { getAllMovies, getMovieById, getMovieByTitle, getMovieByGenre, getMovieByYear, createMovie, deleteMovie, updateMovie };