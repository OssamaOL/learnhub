// routes/courses.js
const router   = require("express").Router()
const mongoose = require("mongoose")
const db       = () => mongoose.connection.db

// POST /api/courses/bulk — insertMany
router.post("/bulk", async (req, res) => {
  try {
    const result = await db().collection("courses").insertMany(req.body)
    res.status(201).json({ inserted: result.insertedCount })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// GET /api/courses — find with filters + sort + pagination
// example: /api/courses?category=Web&sort=price&page=1
router.get("/", async (req, res) => {
  try {
    const { category, difficulty, minPrice, maxPrice, sort = "enrollmentCount", page = 1, limit = 10 } = req.query
    const filter = {}
    if (category)   filter.category   = category
    if (difficulty) filter.difficulty = difficulty
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = parseFloat(minPrice)
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice)
    }
    const courses = await db().collection("courses")
      .find(filter)
      .sort({ [sort]: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit))
      .toArray()
    res.json(courses)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// GET /api/courses/:id — findOne
router.get("/:id", async (req, res) => {
  try {
    const course = await db().collection("courses").findOne({ _id: new mongoose.Types.ObjectId(req.params.id) })
    if (!course) return res.status(404).json({ error: "not found" })
    res.json(course)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// PATCH /api/courses/:id — updateOne $set $push $pull $inc
// body example: { "action": "addTag", "value": "trending" }
router.patch("/:id", async (req, res) => {
  try {
    const oid = new mongoose.Types.ObjectId(req.params.id)
    const { action, value } = req.body
    let update = {}
    if (action === "publish")    update = { $set:  { isPublished: true } }
    if (action === "setPrice")   update = { $set:  { price: value } }
    if (action === "addTag")     update = { $push: { tags: value } }
    if (action === "removeTag")  update = { $pull: { tags: value } }
    if (action === "incCount")   update = { $inc:  { enrollmentCount: 1 } }
    const result = await db().collection("courses").updateOne({ _id: oid }, update)
    res.json({ modified: result.modifiedCount })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// DELETE /api/courses/:id — cascade delete (Phase 4)
router.delete("/:id", async (req, res) => {
  try {
    const oid = new mongoose.Types.ObjectId(req.params.id)
    await db().collection("courses").deleteOne({ _id: oid })
    const l = await db().collection("lessons").deleteMany({ courseId: oid })
    const r = await db().collection("reviews").deleteMany({ courseId: oid })
    const e = await db().collection("enrollments").updateMany({ courseId: oid }, { $set: { status: "cancelled" } })
    res.json({ lessonsDeleted: l.deletedCount, reviewsDeleted: r.deletedCount, enrollmentsCancelled: e.modifiedCount })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

module.exports = router
