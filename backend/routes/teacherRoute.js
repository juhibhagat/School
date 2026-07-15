const express = require('express');

  const router =express.Router();
const validateTeacher = require('../middleware/validateteacher');
  const {createTeacher} = require('../controller/teacherController');
  const {getAllTeachers} = require('../controller/teacherController');
  const {getTeacherById} =require('../controller/teacherController');
  const {updateTeacher} = require('../controller/teacherController');
  const {deleteTeacher} = require('../controller/teacherController');



  router.post("/add", validateTeacher,createTeacher);
  router.get("/", getAllTeachers);
  router.get("/:id",getTeacherById);
  router.put("/:id",updateTeacher);
  router.delete("/:id",deleteTeacher);

  module.exports= router;


  