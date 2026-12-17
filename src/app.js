require('dotenv/config');

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in the environment or .env file');
}
const express = require('express');
const connectDB = require('./db/mongoose');
const userRouter = require('./routes/user');
const expenseRouter = require('./routes/expense');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(userRouter);
app.use(expenseRouter);

const start = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

start();

