const Movie = require('../models/movie.model');
const MovieService = require('../services/movie.service')
/**
 * controller functino to create a new movie
 * @param {*} req {name, desciption}
 * @param {*} res 
 * @returns movie create
 */
const errorResonseBody={
    err:{},
    data:{},
    message:'something wrong with the request',
    success:false
}
const successResonseBody={
    err:{},
    data:{},
    message:'Successfully proccessed the request',
    success:true
}
const createMovie = async (req, res)=>{
    try{
        const movie = await Movie.create(req.body);
        return res.status(201).json({
            success:true,
            error:{},
            data:movie,
            message:'successfully created the movie'

        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:true,
            error:err,
            data:{},
            message:'failure in creating the movie'
        });

    }
};
const deleteMovie = async (req, res)=>{
    try{
        const response = await Movie.deleteOne({
            _id:req.params.movieId
        });
        return res.status(200).json({
            success:true,
            error:{},
            data:movie,
            message:'successfully deleted the movie'

        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:true,
            error:err,
            data:{},
            message:'failure in creating the movie'
        });

    }
};

const getMovie = async(req, res) => {
    try{
        const response = await MovieService.getMovieById(req.params.movieId);
        if(response.err){
            errorResonseBody.err=response.err;
            return res.status(response.code).json(errorResonseBody);
        }
        successResonseBody.data = response;

        return res.status(200).json(successResonseBody);
            
    }catch(err){
        return res.status(500).json(errorResonseBody);

    }
}

module.exports={
    createMovie,
    deleteMovie,
    getMovie
}
