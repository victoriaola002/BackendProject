const Student = require("../models/student")



const createStudent= async (req, res)=>{
    // res.send("created")
    // console.log(req.user)
    const {userId} = req.user
    req.body.createdby= userId

    try {
        const student = await Student.create(req.body)
        res.status(201).json({success: true, student})
    } catch (error) {
        res.json({error})
    }
}

const getStudent = async(req, res)=>{
    // res.send("get all blogs")
    const {userId} = req.user
    try {
        const student = await Student.find({createdby: userId})
        res.status(200).json({success: true, student})
    } catch (error) {
        res.json({error})
    }
}

const getSingleStudent = async(req, res)=>{
    // res.send("single Blog")
    const {userId} = req.user
    const {studentId} = req.params
    try {
        const student = await Student.findOne({createdby: userId, _id: studentId})
        res.status(200).json({success:true, student})
    } catch (error) {
        res.json({error})
    }
}

const updateStudent = async(req, res)=>{
    // res.send("updated")
const {userId} = req.user
const {studentId} = req.params

try {
    const student = await Student.findByIdAndUpdate({createdby: userId, _id: studentId}, req.body, {new: true}, {runValidators: true})
    res.status(200).json({success: true, student})
} catch (error) {
    res.json({error})
}
}

const deleteStudent = async (req, res)=>{
    // res.send("deleted")
 const {userId} = req.user
const {studentId} = req.params

try {
     await Student.findByIdAndDelete({createdby: userId, _id: studentId})
    res.status(200).json({success: true, msg: "student deleted"})
} catch (error) {
    res.json({error})
}
}

module.exports = {createStudent, getStudent, getSingleStudent, updateStudent, deleteStudent}