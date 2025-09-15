import express from 'express'
import 'dotenv/config';
import cors from 'cors'
import http from 'http';
import { configDotenv } from 'dotenv';
import { connect } from 'http2';
import { connectDB } from './lib/db.js';
import userRouter from './routes/userRoutes.js';
import articleRouter from './routes/articleRoutes.js';
import CommentRoute from './routes/commentRoutes.js';
import categoryRouter from './routes/categoryRoutes.js';
import bookmarkRouter from './routes/bookmarkRoutes.js';

const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173', // Your React app URL
    credentials: true
  }));
    


app.use("/api/status", (req, res) => res.send("server is alive"));
app.use("/api/auth", userRouter);
app.use("/api/articles", articleRouter);
app.use("/api/comments", CommentRoute);
app.use("/api/categories", categoryRouter);
app.use("/api/bookmarks", bookmarkRouter);

//connect to mongodb
await connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});