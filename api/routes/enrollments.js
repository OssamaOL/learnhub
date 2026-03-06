// routes/enrollments.js
const router   = require("express").Router()
const mongoose = require("mongoose")
const db       = () => mongoose.connection.db

// POST /api/enrollments — Phase 4: enroll a user (6 steps)
router.post("/", async (req, res) => {
  try {
    const userOid   = new mongoose.Types.ObjectId(req.body.userId)
    const courseOid = new mongoose.Types.ObjectId(req.body.courseId)

    // step 1: user exists?
    const user = await db().collection("users").findOne({ _id: userOid })
    if (!user) return res.status(404).json({ error: "user not found" })

    // step 2: course exists and is published?
    const course = await db().collection("courses").findOne({ _id: courseOid })
    if (!course)             return res.status(404).json({ error: "course not found" })
    if (!course.isPublished) return res.status(400).json({ error: "course not published" })

    // step 3: already enrolled?
    const exists = await db().collection("enrollments").findOne({ userId: userOid, courseId: courseOid })
    if (exists) return res.status(409).json({ error: "already enrolled" })

    // step 4: create enrollment
    const result = await db().collection("enrollments").insertOne({
      userId: userOid, courseId: courseOid, status: "active",
      progress: { completedLessons: [], percentage: 0, lastAccessedAt: new Date() },
      payment: { amount: course.price, method: course.price === 0 ? "free" : "card", paidAt: new Date() },
      enrolledAt: new Date(), completedAt: null
    })

    // step 5: increment course counter
    await db().collection("courses").updateOne({ _id: courseOid }, { $inc: { enrollmentCount: 1 } })

    // step 6: increment user counter
    await db().collection("users").updateOne({ _id: userOid }, { $inc: { totalCoursesEnrolled: 1 } })

    res.status(201).json({ message: "enrolled!", id: result.insertedId })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// GET /api/enrollments — find (filter by userId, courseId, status)
router.get("/", async (req, res) => {
  try {
    const filter = {}
    if (req.query.userId)   filter.userId   = new mongoose.Types.ObjectId(req.query.userId)
    if (req.query.courseId) filter.courseId = new mongoose.Types.ObjectId(req.query.courseId)
    if (req.query.status)   filter.status   = req.query.status
    const enrollments = await db().collection("enrollments").find(filter).toArray()
    res.json(enrollments)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// PATCH /api/enrollments/:id/progress — Phase 4: mark lesson complete
router.patch("/:id/progress", async (req, res) => {
  try {
    const enrollOid = new mongoose.Types.ObjectId(req.params.id)
    const lessonOid = new mongoose.Types.ObjectId(req.body.lessonId)

    // step 1: get enrollment
    const enrollment = await db().collection("enrollments").findOne({ _id: enrollOid })
    if (!enrollment) return res.status(404).json({ error: "not found" })

    // step 2: add lesson to completed array
    await db().collection("enrollments").updateOne({ _id: enrollOid }, { $push: { "progress.completedLessons": lessonOid } })

    // step 3: recalculate percentage
    const total      = await db().collection("lessons").countDocuments({ courseId: enrollment.courseId })
    const refreshed  = await db().collection("enrollments").findOne({ _id: enrollOid })
    const pct        = Math.round((refreshed.progress.completedLessons.length / total) * 100)
    const update     = { $set: { "progress.percentage": pct, "progress.lastAccessedAt": new Date() } }

    // step 4: if 100% mark as completed
    if (pct >= 100) { update.$set.status = "completed"; update.$set.completedAt = new Date() }

    await db().collection("enrollments").updateOne({ _id: enrollOid }, update)
    res.json({ percentage: pct })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// PATCH /api/enrollments/:id — update status
router.patch("/:id", async (req, res) => {
  try {
    const result = await db().collection("enrollments").updateOne(
      { _id: new mongoose.Types.ObjectId(req.params.id) },
      { $set: { status: req.body.status } }
    )
    res.json({ modified: result.modifiedCount })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

module.exports = router
