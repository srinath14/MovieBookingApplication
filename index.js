const express = require('express');
const app = express();//express object
const env = require('dotenv');
const mongoose = require ('mongoose');
const bodyParser = require('body-parser');
const Movie = require('./models/movie.model');

const MovieRoutes = require('./routes/movie.routes');


env.config();

app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());

MovieRoutes(app);//invoking movie routes
app.get('/home', (req, res)=>{
    return res.json({
        success:true
    })
})

app.listen(process.env.PORT,async()=>{

    //this callback is gets excecuted once we successfully start start server on particular server

    console.log(`server started on Port ${process.env.PORT}`);
    try{
    await mongoose.connect(process.env.DB_URL);
    
    console.log("successfully connected to mongodb database")
    /*await Movie.create({
        name:"OriginalGangster",
        Description:"orginal gangstar movie is starrd by Pavan Kalayan",
        casts:["Pavan Kalyan", "Prakash raj", "ArjunDas"],
        director:"sujeeth",
        trailerUrl:"http://localhost:3000/home",
        language:"Telugu",
        releaseDate:"12-09-2025",
        releaseStatus:"RELEASED"
    })*/
    }catch(err){
        console.log("not able to conncet to mongo", err);
    }
    
});