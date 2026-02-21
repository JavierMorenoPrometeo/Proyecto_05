const mongoose = require("mongoose");

const MONGO_URI = "mongodb://localhost:27017/movies";

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Conectado a la base de datos");

    } catch (error) {
        console.log("Error conectando la base de datos", error.message);

    };
};

module.exports = connectDB;
