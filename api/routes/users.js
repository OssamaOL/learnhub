// routes/users.js
const router = require("express").Router()
const mongoose = require("mongoose")
const db = () => mongoose.connection.db

// POST /api/users — insertOne
router.post("/", async (req, res) => {
  try {
    const result = await db().collection("users").insertOne({
      ...req.body, totalCoursesEnrolled: 0, createdAt: new Date(), lastLoginAt: new Date()
    })
    res.status(201).json({ id: result.insertedId })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// GET /api/users — find all (filter by role or city)
router.get("/", async (req, res) => {
  try {
    const filter = {}
    if (req.query.role) filter.role = req.query.role
    if (req.query.city) filter["profile.city"] = req.query.city
    const users = await db().collection("users").find(filter).toArray()
    res.json(users)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// GET /api/users/:id — findOne
router.get("/:id", async (req, res) => {
  try {
    const user = await db().collection("users").findOne({ _id: new mongoose.Types.ObjectId(req.params.id) })
    if (!user) return res.status(404).json({ error: "not found" })
    res.json(user)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// PATCH /api/users/:id — updateOne with $set $push $pull $inc
// body example: { "action": "addSkill", "value": "Docker" }
router.patch("/:id", async (req, res) => {
  try {
    const oid = new mongoose.Types.ObjectId(req.params.id)
    const { action, value } = req.body
    let update = {}
    if (action === "setCity")        update = { $set:  { "profile.city": value } }
    if (action === "addSkill")       update = { $push: { skills: value } }
    if (action === "removeSkill")    update = { $pull: { skills: value } }
    if (action === "deactivate")     update = { $set:  { isActive: false } }
    if (action === "incEnrollments") update = { $inc:  { totalCoursesEnrolled: 1 } }
    const result = await db().collection("users").updateOne({ _id: oid }, update)
    res.json({ modified: result.modifiedCount })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// PUT /api/users/:id/profile — upsert
router.put("/:id/profile", async (req, res) => {
  try {
    const oid = new mongoose.Types.ObjectId(req.params.id)
    const result = await db().collection("users").updateOne(
      { _id: oid },
      { $set: { profile: req.body } },
      { upsert: true }
    )
    res.json({ message: "profile saved", result })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// DELETE /api/users/:id — deleteOne
router.delete("/:id", async (req, res) => {
  try {
    const result = await db().collection("users").deleteOne({ _id: new mongoose.Types.ObjectId(req.params.id) })
    if (result.deletedCount === 0) return res.status(404).json({ error: "not found" })
    res.json({ message: "deleted" })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// GET /api/users/:id/dashboard — Phase 4: user + enrollments + reviews
router.get("/:id/dashboard", async (req, res) => {
  try {
    const oid = new mongoose.Types.ObjectId(req.params.id)
    const user        = await db().collection("users").findOne({ _id: oid })
    const enrollments = await db().collection("enrollments").find({ userId: oid, status: "active" }).toArray()
    const reviews     = await db().collection("reviews").find({ userId: oid }).sort({ createdAt: -1 }).limit(3).toArray()
    res.json({ user, enrollments, reviews })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

module.exports = router
