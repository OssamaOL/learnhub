// routes/reviews.js
const router   = require("express").Router()
const mongoose = require("mongoose")
const db       = () => mongoose.connection.db

// POST /api/reviews — Phase 4: leave a review (4 steps)
router.post("/", async (req, res) => {
  try {
    const userOid   = new mongoose.Types.ObjectId(req.body.userId)
    const courseOid = new mongoose.Types.ObjectId(req.body.courseId)

    // step 1: user must be enrolled
    const enrollment = await db().collection("enrollments").findOne({ userId: userOid, courseId: courseOid })
    if (!enrollment) return res.status(403).json({ error: "you must be enrolled to review" })

    // step 2: no duplicate review
    const existing = await db().collection("reviews").findOne({ userId: userOid, courseId: courseOid })
    if (existing) return res.status(409).json({ error: "you already reviewed this course" })

    // step 3: insert the review
    await db().collection("reviews").insertOne({
      userId: userOid, courseId: courseOid,
      rating: parseInt(req.body.rating), title: req.body.title, comment: req.body.comment,
      isVerified: enrollment.status === "completed",
      helpfulCount: 0, createdAt: new Date(), updatedAt: null
    })

    // step 4: recalculate course average rating
    const all     = await db().collection("reviews").find({ courseId: courseOid }).toArray()
    const average = parseFloat((all.reduce((s, r) => s + r.rating, 0) / all.length).toFixed(1))
    await db().collection("courses").updateOne({ _id: courseOid }, { $set: { "rating.average": average, "rating.count": all.length } })

    res.status(201).json({ message: "review added", newAverage: average })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// GET /api/reviews — find reviews
router.get("/", async (req, res) => {
  try {
    const filter = {}
    if (req.query.courseId) filter.courseId = new mongoose.Types.ObjectId(req.query.courseId)
    if (req.query.userId)   filter.userId   = new mongoose.Types.ObjectId(req.query.userId)
    const reviews = await db().collection("reviews").find(filter).sort({ createdAt: -1 }).toArray()
    res.json(reviews)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// DELETE /api/reviews/:id — deleteOne
router.delete("/:id", async (req, res) => {
  try {
    const result = await db().collection("reviews").deleteOne({ _id: new mongoose.Types.ObjectId(req.params.id) })
    if (result.deletedCount === 0) return res.status(404).json({ error: "not found" })
    res.json({ message: "deleted" })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

module.exports = router
