const Movie = require('../models/movie.model');
/**
 * controller functino to create a new movie
 * @param {*} req {name, desciption}
 * @param {*} res 
 * @returns movie create
 */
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

module.exports={
    createMovie,
}
