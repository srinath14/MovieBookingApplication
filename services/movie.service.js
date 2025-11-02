const Movie = require('../models/movie.model');

const getMovieById = async(id)=>{
    const movie = await Movie.findById(id);
    if(!movie){
        return {
            err:"no movie is found with the corressponding movie", 
            code:404
        }
    };
    return movie;
}
module.exports = {
    getMovieById
}