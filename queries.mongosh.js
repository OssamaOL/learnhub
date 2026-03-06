use("learnhub")

// ─────────────────────────────────────────
// 2.1 — CRUD (queries 1 to 10)
// ─────────────────────────────────────────

// 1. insert a new student
db.users.insertOne({
  firstName: "Karim", lastName: "Mansouri", email: "karim@email.com",
  role: "student",
  profile: { bio: "learning web dev", avatar: "", city: "Rabat", country: "Morocco" },
  skills: ["HTML", "CSS"],
  isActive: true, totalCoursesEnrolled: 0,
  createdAt: new Date(), lastLoginAt: new Date()
})

// 2. insert 3 courses at once
const sophieId = db.users.findOne({ email: "sophie@learnhub.com" })._id
const fatimaId = db.users.findOne({ email: "fatima@learnhub.com" })._id
const lenaId   = db.users.findOne({ email: "lena@learnhub.com" })._id
db.courses.insertMany([
  { title: "TypeScript Basics", description: "learn typescript", instructorId: sophieId, category: "Web",      difficulty: "intermediate", price: 49.99, tags: ["typescript","javascript"], metadata: { duration: 900, totalLessons: 9, language: "fr" }, rating: { average: 0, count: 0 }, isPublished: true,  enrollmentCount: 0, createdAt: new Date(), updatedAt: new Date() },
  { title: "Redis Cache",       description: "caching with redis",instructorId: fatimaId, category: "Database", difficulty: "intermediate", price: 39.99, tags: ["redis","cache"],           metadata: { duration: 700, totalLessons: 7, language: "en" }, rating: { average: 0, count: 0 }, isPublished: false, enrollmentCount: 0, createdAt: new Date(), updatedAt: new Date() },
  { title: "Linux Terminal",    description: "command line basics",instructorId: lenaId,   category: "DevOps",   difficulty: "beginner",     price: 29.99, tags: ["linux","bash"],            metadata: { duration: 600, totalLessons: 6, language: "en" }, rating: { average: 0, count: 0 }, isPublished: true,  enrollmentCount: 0, createdAt: new Date(), updatedAt: new Date() }
])

// 3. update city in a user's nested profile
db.users.updateOne(
  { email: "alice@email.com" },
  { $set: { "profile.city": "Lyon" } }
)

// 4. increment enrollment count by 1
db.courses.updateOne(
  { title: "MongoDB for Beginners" },
  { $inc: { enrollmentCount: 1 } }
)

// 5. add a skill to a user's skills array
db.users.updateOne(
  { email: "alice@email.com" },
  { $push: { skills: "TypeScript" } }
)

// 6. remove a tag from a course
db.courses.updateOne(
  { title: "MongoDB for Beginners" },
  { $pull: { tags: "nosql" } }
)

// 7. deactivate users who didn't log in for more than 6 months
db.users.updateMany(
  { lastLoginAt: { $lt: new Date("2024-06-01") } },
  { $set: { isActive: false } }
)

// 8. upsert: update the user if found, create it if not
db.users.updateOne(
  { email: "ghost@email.com" },
  { $set: { firstName: "Ghost", lastName: "User", email: "ghost@email.com", role: "student", isActive: true, totalCoursesEnrolled: 0, createdAt: new Date(), lastLoginAt: new Date() } },
  { upsert: true }
)

// 9. delete a review by its id
const r = db.reviews.findOne({ rating: 3 })
db.reviews.deleteOne({ _id: r._id })

// 10. delete all cancelled enrollments
db.enrollments.deleteMany({ status: "cancelled" })


// ─────────────────────────────────────────
// 2.2 — SELECTION (queries 11 to 25)
// ─────────────────────────────────────────

// 11. courses priced between 20 and 80
db.courses.find({ price: { $gte: 20, $lte: 80 } })

// 12. courses in Database or Web category
db.courses.find({ category: { $in: ["Database", "Web"] } })

// 13. courses that are not advanced
db.courses.find({ difficulty: { $ne: "advanced" } })

// 14. users who are active AND students
db.users.find({ isActive: true, role: "student" })

// 15. courses that are free OR rated >= 4.5
db.courses.find({ $or: [{ price: 0 }, { "rating.average": { $gte: 4.5 } }] })

// 16. reviews where updatedAt exists and is not null
db.reviews.find({ updatedAt: { $exists: true, $ne: null } })

// 17. users who live in Paris (nested field with dot notation)
db.users.find({ "profile.city": "Paris" })

// 18. published courses with rating >= 4 (using explicit $and)
db.courses.find({ $and: [{ isPublished: true }, { "rating.average": { $gte: 4 } }] })

// 19. enrollments that are neither cancelled nor paused
db.enrollments.find({ status: { $nin: ["cancelled", "paused"] } })

// 20. show only title and price, hide _id (projection)
db.courses.find({}, { _id: 0, title: 1, price: 1 })

// 21. show all user fields except profile
db.users.find({}, { profile: 0 })

// 22. top 5 courses by rating (sort descending, limit 5)
db.courses.find().sort({ "rating.average": -1 }).limit(5)

// 23. all courses sorted by price ascending
db.courses.find().sort({ price: 1 })

// 24. page 2 of courses (10 per page = skip first 10)
db.courses.find().skip(10).limit(10)

// 25. count published courses
db.courses.countDocuments({ isPublished: true })


// ─────────────────────────────────────────
// 2.3 — BUSINESS QUERIES (26 to 30)
// ─────────────────────────────────────────

// 26. enrollment: check → enroll → update counters
const student = db.users.findOne({ email: "karim@email.com" })
const course  = db.courses.findOne({ title: "React Complete Guide" })
const already = db.enrollments.findOne({ userId: student._id, courseId: course._id })

if (already) {
  print("already enrolled")
} else {
  db.enrollments.insertOne({
    userId: student._id, courseId: course._id, status: "active",
    progress: { completedLessons: [], percentage: 0, lastAccessedAt: new Date() },
    payment: { amount: course.price, method: "card", paidAt: new Date() },
    enrolledAt: new Date(), completedAt: null
  })
  db.courses.updateOne({ _id: course._id }, { $inc: { enrollmentCount: 1 } })
  db.users.updateOne({ _id: student._id }, { $inc: { totalCoursesEnrolled: 1 } })
  print("enrolled!")
}

// 27. catalog: published + price < 70 + rating >= 4, sorted by popularity
db.courses.find(
  { $and: [{ isPublished: true }, { price: { $lt: 70 } }, { "rating.average": { $gte: 4 } }] },
  { _id: 0, title: 1, price: 1, "rating.average": 1, enrollmentCount: 1 }
).sort({ enrollmentCount: -1 }).limit(10)

// 28. mark a lesson as complete and recalculate progress
const enroll     = db.enrollments.findOne({ status: "active" })
const lesson     = db.lessons.findOne({ courseId: enroll.courseId })
const totalLess  = db.lessons.countDocuments({ courseId: enroll.courseId })

db.enrollments.updateOne({ _id: enroll._id }, { $push: { "progress.completedLessons": lesson._id } })

const updated = db.enrollments.findOne({ _id: enroll._id })
const pct     = Math.round((updated.progress.completedLessons.length / totalLess) * 100)
const upd     = { $set: { "progress.percentage": pct, "progress.lastAccessedAt": new Date() } }
if (pct >= 100) { upd.$set.status = "completed"; upd.$set.completedAt = new Date() }

db.enrollments.updateOne({ _id: enroll._id }, upd)
print("progress: " + pct + "%")

// 29. cascade delete a course and all its data
const del = db.courses.findOne({ title: "Android with Kotlin" })
db.courses.deleteOne({ _id: del._id })
db.lessons.deleteMany({ courseId: del._id })
db.reviews.deleteMany({ courseId: del._id })
db.enrollments.updateMany({ courseId: del._id }, { $set: { status: "cancelled" } })
print("cascade delete done")

// 30. dashboard: user info + active enrollments + latest reviews
const u       = db.users.findOne({ email: "rayan@email.com" }, { firstName: 1, lastName: 1, email: 1, totalCoursesEnrolled: 1 })
const enrolls = db.enrollments.find({ userId: u._id, status: "active" }).toArray()
const reviews = db.reviews.find({ userId: u._id }).sort({ createdAt: -1 }).limit(3).toArray()
printjson({ user: u, activeEnrollments: enrolls, latestReviews: reviews })
