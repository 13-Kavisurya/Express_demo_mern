// load packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// create express App
const app = express();
app.use(express.json());
app.use(cors());

//DataBase Connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() => console.log("BIT MongoDB connected"))
.catch(err => console.log("Connection Error: ",err ))

// model + schema
const Course = mongoose.model(
    "Course", new mongoose.Schema({name: String ,  email:String }, {versionKey:false}),"courses"
);

app.get('/', (req, res) => {
    res.send('Hello!!!!!');
});
//Read Route
app.get("/courses", async(_req, res) => {
    try{
        const course = await Course.find().select('-__v').lean();
        res.json(course);
    }catch(e){
        res.status(500).json({error:e.error});
    }
    });
    //create route
app.post("/courses" , async (req ,res) => {
    try{
        const course = await Course.create({
            name: req.body.name,
            email: req.body.email,
        });
        res.status(201).json(course);
    }catch(e){
        res.status(400).json({error:e.message});

    }
});

const port = process.env.PORT || 4005;
app.listen(port, () => console.log(`Listening on PORT ${port}...`));
