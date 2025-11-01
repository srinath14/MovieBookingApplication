const express = require('express');
const app = express();//express object
const env = require('dotenv')
const mongoose = require ('mongoose')



env.config();


app.get('/home', (req, res)=>{
    return res.json({
        success:true
    })
})

app.listen(process.env.PORT,async()=>{

    //this callback is gets excecuted once we successfully start start server on particular server

    console.log(`server started on Port ${process.env.PORT}`);
    await mongoose.connect(process.env.DB_URL);
    console.log("successfully connected to mongodb database")
});