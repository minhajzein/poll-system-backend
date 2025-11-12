import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import connectDB from './connections/db.mjs';

dotenv.config();

// routes
import pollRouter from './routes/poll.router.mjs';
import morgan from 'morgan';


const app = express();

connectDB(process.env.MONGO_URL)

app.use(morgan('dev'));
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());



mongoose.connection.once('open', () => {
    app.listen(process.env.PORT || 3000, () => {
        console.log(`Server is running on port ${process.env.PORT || 3000}`);
    });
});



app.use('/api/polls', pollRouter);


export default app;