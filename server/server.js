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
app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (like curl or Postman)
      if (!origin) return callback(null, true);

      // allow all localhost ports for dev
      if (origin.startsWith("http://localhost:")) {
        return callback(null, true);
      }

      // restrict everything else
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
    


app.use("/api/status", (req, res) => res.send("server is alive"));
app.use("/api/auth", userRouter);
app.use("/api/articles", articleRouter);
app.use("/api/comments", CommentRoute);
app.use("/api/categories", categoryRouter);
app.use("/api/bookmarks", bookmarkRouter);

//connect to mongodb
// Start server after DB connects
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();