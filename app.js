import express from 'express';
import morgan from 'morgan';

import bookRouter from './routes/bookRoutes.js';

const app = express();
app.use(morgan());
app.use(express.json());

app.get('/health', (req, res, next) => {
  console.log("Working fine");
  res.status(200).json({
    data: "working fine"
  })
})

app.use("/book", bookRouter);

export default app;