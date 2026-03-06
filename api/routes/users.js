const express = require('express')
const router = express.Router()
const User = require('../models/User')
const Enrollment = require('../models/Enrollment')
const Review = require('../models/Review')

// ── GET /api/users ────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.role) filter.role = req.query.role
    if (req.query.isActive) filter.isActive = req.query.isActive === 'true'

    const users = await User.find(filter)
    res.json(users)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/users/:id ────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/users ───────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const user = await User.create(req.body)
    res.status(201).json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── PUT /api/users/:id/profile ────────────────────────────
// Upsert — update profile if user exists, create if not
router.put('/:id/profile', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: { profile: req.body } },
      { new: true, upsert: true }
    )
    res.json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /api/users/:id ──────────────────────────────────
router.patch('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    )
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/users/:id/dashboard ─────────────────────────
// Business Logic: 3 queries combined into one response
router.get('/:id/dashboard', async (req, res) => {
  try {
    // Query 1 — get the user info
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })

    // Query 2 — get all active enrollments with course details
    const enrollments = await Enrollment.find({
      userId: req.params.id,
      status: 'active'
    }).populate('courseId', 'title category difficulty price')

    // Query 3 — get the 3 most recent reviews by this user
    const reviews = await Review.find({ userId: req.params.id })
      .sort({ createdAt: -1 })
      .limit(3)
      .populate('courseId', 'title')

    // Return all 3 together
    res.json({ user, enrollments, reviews })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/users/:id ─────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json({ message: 'User deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router