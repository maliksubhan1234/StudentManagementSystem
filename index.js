import env from 'dotenv';
env.config();
const PORT=process.env.PORT;
import express from 'express';
import studentRoutes from './routes/index.route.js'
const app=express();
app.use(express.json());
app.use('/api/v0',studentRoutes)

app.listen(PORT,()=>{
    console.log(`Server is Listening at http://localhost:${PORT}`);
})
