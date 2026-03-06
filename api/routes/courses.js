const express = require('express')
const router = express.Router()
const Course = require('../models/Course')
const Lesson = require('../models/Lesson')
const Review = require('../models/Review')
const Enrollment = require('../models/Enrollment')

// ── GET /api/courses ──────────────────────────────────────
// Get all courses with optional filters, sort, pagination
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.category) filter.category = req.query.category
    if (req.query.difficulty) filter.difficulty = req.query.difficulty
    if (req.query.isPublished) filter.isPublished = req.query.isPublished === 'true'
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {}
      if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice)
      if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice)
    }

    const sort = {}
    if (req.query.sortBy) sort[req.query.sortBy] = req.query.order === 'desc' ? -1 : 1

    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const skip = (page - 1) * limit

    const courses = await Course.find(filter).sort(sort).skip(skip).limit(limit)
    res.json(courses)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/courses/:id ──────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    if (!course) return res.status(404).json({ error: 'Course not found' })
    res.json(course)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/courses ─────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const course = await Course.create(req.body)
    res.status(201).json(course)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/courses/bulk ────────────────────────────────
router.post('/bulk', async (req, res) => {
  try {
    const courses = await Course.insertMany(req.body)
    res.status(201).json(courses)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /api/courses/:id ────────────────────────────────
// Update a course — supports $set, $push, $pull, $inc
router.patch('/:id', async (req, res) => {
  try {
    const { set, push, pull, inc } = req.body
    const update = {}
    if (set)  update.$set  = set
    if (push) update.$push = push
    if (pull) update.$pull = pull
    if (inc)  update.$inc  = inc

    const course = await Course.findByIdAndUpdate(req.params.id, update, { new: true })
    if (!course) return res.status(404).json({ error: 'Course not found' })
    res.json(course)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/courses/:id ───────────────────────────────
// Business Logic: cascade delete — removes everything linked to this course
router.delete('/:id', async (req, res) => {
  try {
    const courseId = req.params.id

    // Check the course exists first
    const course = await Course.findById(courseId)
    if (!course) return res.status(404).json({ error: 'Course not found' })

    // 1. Delete the course itself
    await Course.findByIdAndDelete(courseId)

    // 2. Delete all lessons that belong to this course
    await Lesson.deleteMany({ courseId })

    // 3. Delete all reviews for this course
    await Review.deleteMany({ courseId })

    // 4. Don't delete enrollments — just mark them as cancelled
    await Enrollment.updateMany({ courseId }, { $set: { status: 'cancelled' } })

    res.json({
      message: 'Course deleted',
      deleted: { course: 1 },
      cleaned: { lessons: 'all', reviews: 'all', enrollments: 'marked cancelled' }
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router