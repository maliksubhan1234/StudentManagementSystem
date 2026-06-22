import express from 'express';
import studentRoutes from './studentRoutes/student.route.js'
const router=express.Router();

router.use('/student',studentRoutes);

export default router;