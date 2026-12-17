const express = require('express');
const Expense = require('../models/expense');
const auth = require('../middleware/auth');

const router = express.Router();

// Create an expense
router.post('/expenses', auth, async (req, res) => {
  try {
    const expense = new Expense({
      ...req.body,
      owner: req.user._id,
    });

    await expense.save();
    res.status(201).send(expense);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// List only this user's expenses
router.get('/expenses', auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ owner: req.user._id });
    res.send(expenses);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Get one of this user's expenses
router.get('/expenses/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!expense) {
      return res.status(404).send({ error: 'Expense not found' });
    }

    res.send(expense);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Update one of this user's expenses
router.patch('/expenses/:id', auth, async (req, res) => {
  const allowedUpdates = ['title', 'amount', 'category', 'notes', 'isPaid'];
  const updates = Object.keys(req.body);
  const isValidOperation = updates.every((update) =>
    allowedUpdates.includes(update)
  );

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates' });
  }

  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!expense) {
      return res.status(404).send({ error: 'Expense not found' });
    }

    updates.forEach((update) => {
      expense[update] = req.body[update];
    });

    await expense.save();
    res.send(expense);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Delete one of this user's expenses
router.delete('/expenses/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!expense) {
      return res.status(404).send({ error: 'Expense not found' });
    }

    res.send(expense);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

module.exports = router;