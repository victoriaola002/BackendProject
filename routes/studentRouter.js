const router = require("express").Router()
const {createStudent, getStudent, getSingleStudent, updateStudent, deleteStudent} = require("../controllers/student")



router.route("/").post(createStudent).get(getStudent)
router.route("/:studentId").patch(updateStudent).get(getSingleStudent).delete(deleteStudent)

module.exports = router