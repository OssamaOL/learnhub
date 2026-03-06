const express = require('express')
const router = express.Router()
const Enrollment = require('../models/Enrollment')
const User = require('../models/User')
const Course = require('../models/Course')
const Lesson = require('../models/Lesson')

// ── POST /api/enrollments ─────────────────────────────────
// Business Logic: 6-step enrollment with full validation
router.post('/', async (req, res) => {
  try {
    const { userId, courseId } = req.body

    // Step 1 — check the user exists
    const user = await User.findById(userId)
    if (!user) return res.status(404).json({ error: 'User not found' })

    // Step 2 — check the course exists and is published
    const course = await Course.findById(courseId)
    if (!course) return res.status(404).json({ error: 'Course not found' })
    if (!course.isPublished) return res.status(400).json({ error: 'Course is not published yet' })

    // Step 3 — check the user is not already enrolled
    const existing = await Enrollment.findOne({ userId, courseId })
    if (existing) return res.status(400).json({ error: 'User is already enrolled in this course' })

    // Step 4 — create the enrollment
    const enrollment = await Enrollment.create({
      userId,
      courseId,
      status: 'active',
      progress: { completedLessons: [], percentage: 0 }
    })

    // Step 5 — increment the course enrollmentCount by 1
    await Course.updateOne({ _id: courseId }, { $inc: { enrollmentCount: 1 } })

    // Step 6 — increment the user totalCoursesEnrolled by 1
    await User.updateOne({ _id: userId }, { $inc: { totalCoursesEnrolled: 1 } })

    res.status(201).json(enrollment)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/enrollments ──────────────────────────────────
// Get all enrollments (with optional filters)
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.userId) filter.userId = req.query.userId
    if (req.query.courseId) filter.courseId = req.query.courseId
    if (req.query.status) filter.status = req.query.status

    const enrollments = await Enrollment.find(filter)
      .populate('userId', 'firstName lastName email')
      .populate('courseId', 'title category')

    res.json(enrollments)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/enrollments/:id ──────────────────────────────
// Get one enrollment by ID
router.get('/:id', async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('userId', 'firstName lastName email')
      .populate('courseId', 'title category')

    if (!enrollment) return res.status(404).json({ error: 'Enrollment not found' })
    res.json(enrollment)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /api/enrollments/:id/progress ──────────────────
// Business Logic: mark a lesson complete + recalculate percentage
router.patch('/:id/progress', async (req, res) => {
  try {
    const { lessonId } = req.body

    // Add the lesson ID into the completedLessons array
    await Enrollment.updateOne(
      { _id: req.params.id },
      { $push: { 'progress.completedLessons': lessonId } }
    )

    // Reload enrollment to get updated data
    const enrollment = await Enrollment.findById(req.params.id)
    if (!enrollment) return res.status(404).json({ error: 'Enrollment not found' })

    // Count total lessons in the course
    const totalLessons = await Lesson.countDocuments({ courseId: enrollment.courseId })

    // Calculate the new percentage
    const completed = enrollment.progress.completedLessons.length
    const percentage = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0

    // Build the update — if 100% mark as completed
    const updateFields = { 'progress.percentage': percentage }
    if (percentage === 100) {
      updateFields.status = 'completed'
      updateFields.completedAt = new Date()
    }

    const updated = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true }
    )

    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/enrollments/:id ───────────────────────────
// Cancel a single enrollment
router.delete('/:id', async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id)
    if (!enrollment) return res.status(404).json({ error: 'Enrollment not found' })
    res.json({ message: 'Enrollment deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router