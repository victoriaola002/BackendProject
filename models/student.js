const mongoose = require("mongoose")
const {isEmail} = require("validator")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const Schema = mongoose.Schema

const studentSchema = new Schema({
    fullname:{
        type: String,
        required: [true, "Please provide a name"]
    },
    email:{
        type: String,
        required: [true, "Please provide email"],
        unique: true,
        validate: [isEmail, "Please provide a valid email"]
    },
    matricNo: {
        type: String,
        unique: true,
        required: [true, "Please provide a password"]   
    },
    level: {
        type: String,
        required: [true, "add your level"],
        enum: ["100lvl, 200lvl, 300lvl, 400lvl, 500lvl"]
    },
    department: {
        type: String,
        required: [true, "please add your department"]
    },
    age: {
        type: String,
        required: [true, "please add your age"]
    },
    gender: {
        type: String,
        required: [true, "add your gender"]
    },
    courses:{
        type: String,
        required: [true, "add your courses here"],
        enum:["Computer-Science", "Business Admin", "Information and Technology", "Mathematics","English"]
    },
    GPA:{
        type: Number,
        required: [true, "fill in your GPA"]
    },
    createdby: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: [true, "please provide a writer"]
    }
},{timestamps: true})


module.exports = mongoose.model("Student", studentSchema)