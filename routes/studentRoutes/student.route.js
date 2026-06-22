import express from 'express'
import { createStudent, deleteStudent, getStudent, updateStudent } from '../../controllers/student.controller.js';
const router=express.Router();

router.get('/getstudent/:id',getStudent);
router.delete('/deletestudent/:id',deleteStudent);
router.post('/createstudent',createStudent)
router.put('/updatestudent/:id',updateStudent);

export default router;