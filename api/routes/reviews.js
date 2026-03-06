const express = require('express')
const router = express.Router()
const Review = require('../models/Review')
const Enrollment = require('../models/Enrollment')
const Course = require('../models/Course')

// ── POST /api/reviews ─────────────────────────────────────
// Business Logic: validate enrollment, no duplicate, recalculate average
router.post('/', async (req, res) => {
  try {
    const { userId, courseId, rating, title, comment } = req.body

    // Check the user is actually enrolled in this course
    const enrollment = await Enrollment.findOne({ userId, courseId })
    if (!enrollment) {
      return res.status(400).json({ error: 'You must be enrolled in this course to leave a review' })
    }

    // Check they haven't already reviewed this course
    const existing = await Review.findOne({ userId, courseId })
    if (existing) {
      return res.status(400).json({ error: 'You have already reviewed this course' })
    }

    // Create the review
    const review = await Review.create({ userId, courseId, rating, title, comment })

    // Recalculate the course average rating
    const allReviews = await Review.find({ courseId })
    const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0)
    const newAverage = totalRating / allReviews.length

    // Update the course with new average and count
    await Course.updateOne(
      { _id: courseId },
      { $set: { 'rating.average': newAverage, 'rating.count': allReviews.length } }
    )

    res.status(201).json(review)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/reviews ──────────────────────────────────────
// Get all reviews with optional filters
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.courseId) filter.courseId = req.query.courseId
    if (req.query.userId) filter.userId = req.query.userId

    const reviews = await Review.find(filter)
      .populate('userId', 'firstName lastName')
      .populate('courseId', 'title')
      .sort({ createdAt: -1 })

    res.json(reviews)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/reviews/:id ──────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('userId', 'firstName lastName')
      .populate('courseId', 'title')

    if (!review) return res.status(404).json({ error: 'Review not found' })
    res.json(review)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/reviews/:id ───────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)
    if (!review) return res.status(404).json({ error: 'Review not found' })
    res.json({ message: 'Review deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router