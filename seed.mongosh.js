// seed.mongosh.js
// run: mongosh "mongodb://localhost:27017" seed.mongosh.js

use("learnhub")

db.users.drop()
db.courses.drop()
db.lessons.drop()
db.enrollments.drop()
db.reviews.drop()

// ── USERS (20) ─────────────────────────────────────────────

db.users.insertMany([
  { firstName: "Alice",  lastName: "Martin",   email: "alice@email.com",  role: "student",    profile: { bio: "CS student",         avatar: "https://i.pravatar.cc/150?u=1",  city: "Paris",      country: "France"  }, skills: ["JavaScript","Python"],       isActive: true,  totalCoursesEnrolled: 2, createdAt: ISODate("2024-01-10"), lastLoginAt: ISODate("2024-12-01") },
  { firstName: "Thomas", lastName: "Leroy",    email: "thomas@email.com", role: "student",    profile: { bio: "web dev student",    avatar: "https://i.pravatar.cc/150?u=2",  city: "Lyon",       country: "France"  }, skills: ["HTML","CSS"],                isActive: true,  totalCoursesEnrolled: 2, createdAt: ISODate("2024-02-05"), lastLoginAt: ISODate("2024-12-02") },
  { firstName: "Sara",   lastName: "Kowalski", email: "sara@email.com",   role: "student",    profile: { bio: "learning devops",    avatar: "https://i.pravatar.cc/150?u=3",  city: "Warsaw",     country: "Poland"  }, skills: ["Linux","Python"],            isActive: true,  totalCoursesEnrolled: 3, createdAt: ISODate("2024-03-01"), lastLoginAt: ISODate("2024-12-04") },
  { firstName: "Carlos", lastName: "Gomez",    email: "carlos@email.com", role: "student",    profile: { bio: "backend dev",        avatar: "https://i.pravatar.cc/150?u=4",  city: "Madrid",     country: "Spain"   }, skills: ["Java","SQL"],                isActive: true,  totalCoursesEnrolled: 4, createdAt: ISODate("2024-01-20"), lastLoginAt: ISODate("2024-12-03") },
  { firstName: "Amira",  lastName: "Hassan",   email: "amira@email.com",  role: "student",    profile: { bio: "data student",       avatar: "https://i.pravatar.cc/150?u=5",  city: "Cairo",      country: "Egypt"   }, skills: ["Python","R"],                isActive: true,  totalCoursesEnrolled: 2, createdAt: ISODate("2024-04-12"), lastLoginAt: ISODate("2024-12-01") },
  { firstName: "Lucas",  lastName: "Fontaine", email: "lucas@email.com",  role: "student",    profile: { bio: "junior dev",         avatar: "https://i.pravatar.cc/150?u=6",  city: "Paris",      country: "France"  }, skills: ["JavaScript"],                isActive: false, totalCoursesEnrolled: 1, createdAt: ISODate("2024-05-01"), lastLoginAt: ISODate("2024-05-10") },
  { firstName: "Nina",   lastName: "Petit",    email: "nina@email.com",   role: "student",    profile: { bio: "design to code",     avatar: "https://i.pravatar.cc/150?u=7",  city: "Marseille",  country: "France"  }, skills: ["Figma","HTML"],              isActive: true,  totalCoursesEnrolled: 1, createdAt: ISODate("2024-03-05"), lastLoginAt: ISODate("2024-11-25") },
  { firstName: "Rayan",  lastName: "Belkacem", email: "rayan@email.com",  role: "student",    profile: { bio: "building a saas",    avatar: "https://i.pravatar.cc/150?u=8",  city: "Algiers",    country: "Algeria" }, skills: ["Node.js","MongoDB"],         isActive: true,  totalCoursesEnrolled: 5, createdAt: ISODate("2024-01-05"), lastLoginAt: ISODate("2024-12-10") },
  { firstName: "Jade",   lastName: "Nguyen",   email: "jade@email.com",   role: "student",    profile: { bio: "frontend lover",     avatar: "https://i.pravatar.cc/150?u=9",  city: "Paris",      country: "France"  }, skills: ["React","TypeScript"],        isActive: true,  totalCoursesEnrolled: 2, createdAt: ISODate("2024-04-30"), lastLoginAt: ISODate("2024-12-09") },
  { firstName: "Mehdi",  lastName: "Trabelsi", email: "mehdi@email.com",  role: "student",    profile: { bio: "engineering student",avatar: "https://i.pravatar.cc/150?u=10", city: "Tunis",      country: "Tunisia" }, skills: ["Java","Python"],             isActive: true,  totalCoursesEnrolled: 3, createdAt: ISODate("2024-02-14"), lastLoginAt: ISODate("2024-12-06") },
  { firstName: "Emma",   lastName: "Muller",   email: "emma@email.com",   role: "student",    profile: { bio: "cs grad",            avatar: "https://i.pravatar.cc/150?u=11", city: "Munich",     country: "Germany" }, skills: ["C++","Python"],              isActive: false, totalCoursesEnrolled: 0, createdAt: ISODate("2024-03-20"), lastLoginAt: ISODate("2024-03-25") },
  { firstName: "Yusuf",  lastName: "Diallo",   email: "yusuf@email.com",  role: "student",    profile: { bio: "mobile dev",         avatar: "https://i.pravatar.cc/150?u=12", city: "Dakar",      country: "Senegal" }, skills: ["Flutter","Dart"],            isActive: true,  totalCoursesEnrolled: 2, createdAt: ISODate("2024-06-10"), lastLoginAt: ISODate("2024-11-28") },
  { firstName: "Lea",    lastName: "Girard",   email: "lea@email.com",    role: "student",    profile: { bio: "bootcamp grad",      avatar: "https://i.pravatar.cc/150?u=13", city: "Toulouse",   country: "France"  }, skills: ["JavaScript","Node.js"],      isActive: true,  totalCoursesEnrolled: 4, createdAt: ISODate("2024-05-18"), lastLoginAt: ISODate("2024-12-07") },
  { firstName: "Omar",   lastName: "Farooq",   email: "omar@email.com",   role: "student",    profile: { bio: "sysadmin",           avatar: "https://i.pravatar.cc/150?u=14", city: "Karachi",    country: "Pakistan"}, skills: ["Linux","Bash"],              isActive: false, totalCoursesEnrolled: 2, createdAt: ISODate("2024-03-10"), lastLoginAt: ISODate("2024-04-01") },
  { firstName: "Chloe",  lastName: "Renard",   email: "chloe@email.com",  role: "student",    profile: { bio: "marketing to tech",  avatar: "https://i.pravatar.cc/150?u=15", city: "Nice",       country: "France"  }, skills: ["HTML","CSS"],                isActive: true,  totalCoursesEnrolled: 1, createdAt: ISODate("2024-07-22"), lastLoginAt: ISODate("2024-11-20") },
  { firstName: "Sophie", lastName: "Bernard",  email: "sophie@learnhub.com", role: "instructor", profile: { bio: "10 years web dev",  avatar: "https://i.pravatar.cc/150?u=16", city: "Paris",    country: "France"  }, skills: ["JavaScript","React","Node.js"],isActive: true, totalCoursesEnrolled: 0, createdAt: ISODate("2023-06-01"), lastLoginAt: ISODate("2024-12-10") },
  { firstName: "Marc",   lastName: "Dupont",   email: "marc@learnhub.com",   role: "instructor", profile: { bio: "data scientist",    avatar: "https://i.pravatar.cc/150?u=17", city: "Lyon",     country: "France"  }, skills: ["Python","Machine Learning"],  isActive: true, totalCoursesEnrolled: 0, createdAt: ISODate("2023-07-15"), lastLoginAt: ISODate("2024-12-08") },
  { firstName: "Lena",   lastName: "Schmidt",  email: "lena@learnhub.com",   role: "instructor", profile: { bio: "devops engineer",   avatar: "https://i.pravatar.cc/150?u=18", city: "Berlin",   country: "Germany" }, skills: ["Docker","Kubernetes","AWS"],  isActive: true, totalCoursesEnrolled: 0, createdAt: ISODate("2023-08-20"), lastLoginAt: ISODate("2024-11-30") },
  { firstName: "James",  lastName: "Wilson",   email: "james@learnhub.com",  role: "instructor", profile: { bio: "mobile dev",        avatar: "https://i.pravatar.cc/150?u=19", city: "London",   country: "UK"      }, skills: ["Swift","Kotlin","Flutter"],   isActive: true, totalCoursesEnrolled: 0, createdAt: ISODate("2023-09-05"), lastLoginAt: ISODate("2024-12-05") },
  { firstName: "Fatima", lastName: "El Amin",  email: "fatima@learnhub.com", role: "instructor", profile: { bio: "database architect",avatar: "https://i.pravatar.cc/150?u=20", city: "Casablanca",country: "Morocco"}, skills: ["MongoDB","PostgreSQL"],      isActive: true, totalCoursesEnrolled: 0, createdAt: ISODate("2023-10-01"), lastLoginAt: ISODate("2024-12-12") }
])

print("users: " + db.users.countDocuments())

// save instructor ids
const sophie = db.users.findOne({ email: "sophie@learnhub.com" })._id
const marc   = db.users.findOne({ email: "marc@learnhub.com" })._id
const lena   = db.users.findOne({ email: "lena@learnhub.com" })._id
const james  = db.users.findOne({ email: "james@learnhub.com" })._id
const fatima = db.users.findOne({ email: "fatima@learnhub.com" })._id

// ── COURSES (15) ───────────────────────────────────────────

db.courses.insertMany([
  { title: "MongoDB for Beginners",      description: "Learn MongoDB basics",             instructorId: fatima, category: "Database", difficulty: "beginner",     price: 49.99, tags: ["mongodb","nosql","database"],      metadata: { duration: 1200, totalLessons: 12, language: "fr" }, rating: { average: 4.7, count: 128 }, isPublished: true,  enrollmentCount: 356, createdAt: ISODate("2024-03-01"), updatedAt: ISODate("2024-11-20") },
  { title: "Advanced MongoDB",           description: "Aggregation and performance",       instructorId: fatima, category: "Database", difficulty: "advanced",     price: 89.99, tags: ["mongodb","aggregation","advanced"], metadata: { duration: 1800, totalLessons: 18, language: "fr" }, rating: { average: 4.9, count: 74  }, isPublished: true,  enrollmentCount: 201, createdAt: ISODate("2024-04-10"), updatedAt: ISODate("2024-12-01") },
  { title: "Full Stack JavaScript",      description: "Node.js Express and React",         instructorId: sophie, category: "Web",      difficulty: "intermediate", price: 69.99, tags: ["javascript","nodejs","react"],     metadata: { duration: 2400, totalLessons: 24, language: "fr" }, rating: { average: 4.6, count: 210 }, isPublished: true,  enrollmentCount: 542, createdAt: ISODate("2024-02-15"), updatedAt: ISODate("2024-11-30") },
  { title: "HTML and CSS Basics",        description: "Build your first website",          instructorId: sophie, category: "Web",      difficulty: "beginner",     price: 0,     tags: ["html","css","beginner"],           metadata: { duration: 600,  totalLessons: 8,  language: "fr" }, rating: { average: 4.3, count: 320 }, isPublished: true,  enrollmentCount: 1200,createdAt: ISODate("2024-01-10"), updatedAt: ISODate("2024-10-15") },
  { title: "Machine Learning Python",    description: "ML algorithms with scikit-learn",   instructorId: marc,   category: "AI",       difficulty: "intermediate", price: 79.99, tags: ["python","machine-learning","ai"],  metadata: { duration: 3000, totalLessons: 30, language: "en" }, rating: { average: 4.8, count: 156 }, isPublished: true,  enrollmentCount: 430, createdAt: ISODate("2024-03-20"), updatedAt: ISODate("2024-12-05") },
  { title: "Deep Learning",              description: "Neural networks and CNNs",          instructorId: marc,   category: "AI",       difficulty: "advanced",     price: 99.99, tags: ["deep-learning","neural-networks"], metadata: { duration: 3600, totalLessons: 36, language: "en" }, rating: { average: 4.7, count: 88  }, isPublished: true,  enrollmentCount: 185, createdAt: ISODate("2024-05-01"), updatedAt: ISODate("2024-12-03") },
  { title: "Docker and Kubernetes",      description: "Containers and orchestration",      instructorId: lena,   category: "DevOps",   difficulty: "intermediate", price: 64.99, tags: ["docker","kubernetes","devops"],    metadata: { duration: 1500, totalLessons: 15, language: "en" }, rating: { average: 4.5, count: 98  }, isPublished: true,  enrollmentCount: 278, createdAt: ISODate("2024-04-05"), updatedAt: ISODate("2024-11-25") },
  { title: "CI/CD GitHub Actions",       description: "Automate your deployments",         instructorId: lena,   category: "DevOps",   difficulty: "beginner",     price: 39.99, tags: ["github-actions","ci-cd","devops"], metadata: { duration: 900,  totalLessons: 10, language: "en" }, rating: { average: 4.4, count: 65  }, isPublished: true,  enrollmentCount: 189, createdAt: ISODate("2024-06-15"), updatedAt: ISODate("2024-11-10") },
  { title: "iOS with Swift",             description: "Build iPhone apps",                 instructorId: james,  category: "Mobile",   difficulty: "intermediate", price: 74.99, tags: ["swift","ios","mobile"],            metadata: { duration: 2100, totalLessons: 21, language: "en" }, rating: { average: 4.6, count: 112 }, isPublished: true,  enrollmentCount: 234, createdAt: ISODate("2024-02-28"), updatedAt: ISODate("2024-11-18") },
  { title: "Flutter for Beginners",      description: "Cross-platform mobile apps",        instructorId: james,  category: "Mobile",   difficulty: "beginner",     price: 54.99, tags: ["flutter","dart","mobile"],         metadata: { duration: 1600, totalLessons: 16, language: "fr" }, rating: { average: 4.5, count: 143 }, isPublished: true,  enrollmentCount: 312, createdAt: ISODate("2024-03-12"), updatedAt: ISODate("2024-12-02") },
  { title: "PostgreSQL Basics",          description: "SQL and relational databases",      instructorId: fatima, category: "Database", difficulty: "intermediate", price: 59.99, tags: ["postgresql","sql","database"],     metadata: { duration: 1400, totalLessons: 14, language: "fr" }, rating: { average: 4.2, count: 87  }, isPublished: true,  enrollmentCount: 198, createdAt: ISODate("2024-05-22"), updatedAt: ISODate("2024-11-15") },
  { title: "React Complete Guide",       description: "Hooks context and Redux",           instructorId: sophie, category: "Web",      difficulty: "intermediate", price: 69.99, tags: ["react","javascript","frontend"],   metadata: { duration: 2200, totalLessons: 22, language: "fr" }, rating: { average: 4.8, count: 265 }, isPublished: true,  enrollmentCount: 680, createdAt: ISODate("2024-01-25"), updatedAt: ISODate("2024-12-08") },
  { title: "Python Data Analysis",       description: "Pandas numpy and matplotlib",       instructorId: marc,   category: "AI",       difficulty: "beginner",     price: 44.99, tags: ["python","pandas","data"],          metadata: { duration: 1100, totalLessons: 11, language: "fr" }, rating: { average: 4.4, count: 190 }, isPublished: true,  enrollmentCount: 510, createdAt: ISODate("2024-02-05"), updatedAt: ISODate("2024-11-28") },
  { title: "Android with Kotlin",        description: "Build Android apps",                instructorId: james,  category: "Mobile",   difficulty: "intermediate", price: 74.99, tags: ["kotlin","android","mobile"],       metadata: { duration: 2000, totalLessons: 20, language: "en" }, rating: { average: 4.3, count: 76  }, isPublished: false, enrollmentCount: 45,  createdAt: ISODate("2024-09-01"), updatedAt: ISODate("2024-11-05") },
  { title: "AWS Cloud Practitioner",     description: "Prepare for AWS certification",     instructorId: lena,   category: "DevOps",   difficulty: "beginner",     price: 59.99, tags: ["aws","cloud","devops"],            metadata: { duration: 1300, totalLessons: 13, language: "en" }, rating: { average: 4.6, count: 132 }, isPublished: true,  enrollmentCount: 367, createdAt: ISODate("2024-04-18"), updatedAt: ISODate("2024-12-01") }
])

print("courses: " + db.courses.countDocuments())

// save course ids
const mongoC   = db.courses.findOne({ title: "MongoDB for Beginners" })._id
const reactC   = db.courses.findOne({ title: "React Complete Guide" })._id
const fsC      = db.courses.findOne({ title: "Full Stack JavaScript" })._id
const htmlC    = db.courses.findOne({ title: "HTML and CSS Basics" })._id
const mlC      = db.courses.findOne({ title: "Machine Learning Python" })._id
const dockerC  = db.courses.findOne({ title: "Docker and Kubernetes" })._id
const flutterC = db.courses.findOne({ title: "Flutter for Beginners" })._id
const pyC      = db.courses.findOne({ title: "Python Data Analysis" })._id

// ── LESSONS (30) ───────────────────────────────────────────

db.lessons.insertMany([
  { courseId: mongoC,   title: "What is MongoDB",          content: "Intro to NoSQL",               type: "video", order: 1, duration: 45, resources: [{ name: "slides", url: "https://cdn.learnhub.com/1.pdf" }], isFree: true,  createdAt: ISODate("2024-03-01") },
  { courseId: mongoC,   title: "CRUD Operations",           content: "insert find update delete",    type: "video", order: 2, duration: 60, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-02") },
  { courseId: mongoC,   title: "CRUD Quiz",                 content: "Test your knowledge",          type: "quiz",  order: 3, duration: 15, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-03") },
  { courseId: mongoC,   title: "Indexes",                   content: "Speed up your queries",        type: "video", order: 4, duration: 40, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-04") },
  { courseId: reactC,   title: "useState and useEffect",    content: "React hooks basics",           type: "video", order: 1, duration: 80, resources: [],                                                            isFree: true,  createdAt: ISODate("2024-01-25") },
  { courseId: reactC,   title: "Redux Toolkit",             content: "Global state",                 type: "video", order: 2, duration: 90, resources: [],                                                            isFree: false, createdAt: ISODate("2024-01-26") },
  { courseId: reactC,   title: "React Router",              content: "Multi-page apps",              type: "video", order: 3, duration: 50, resources: [],                                                            isFree: false, createdAt: ISODate("2024-01-27") },
  { courseId: fsC,      title: "Setting up Express",        content: "Node.js and Express",          type: "video", order: 1, duration: 55, resources: [],                                                            isFree: true,  createdAt: ISODate("2024-02-15") },
  { courseId: fsC,      title: "React meets API",           content: "Connect frontend to backend",  type: "video", order: 2, duration: 70, resources: [],                                                            isFree: false, createdAt: ISODate("2024-02-16") },
  { courseId: fsC,      title: "Authentication",            content: "JWT and sessions",             type: "video", order: 3, duration: 90, resources: [],                                                            isFree: false, createdAt: ISODate("2024-02-17") },
  { courseId: htmlC,    title: "HTML Structure",            content: "Tags and attributes",          type: "text",  order: 1, duration: 30, resources: [],                                                            isFree: true,  createdAt: ISODate("2024-01-10") },
  { courseId: htmlC,    title: "CSS Flexbox",               content: "Responsive layouts",           type: "video", order: 2, duration: 50, resources: [],                                                            isFree: false, createdAt: ISODate("2024-01-11") },
  { courseId: htmlC,    title: "CSS Grid",                  content: "Grid layout system",           type: "video", order: 3, duration: 45, resources: [],                                                            isFree: false, createdAt: ISODate("2024-01-12") },
  { courseId: mlC,      title: "Linear Regression",         content: "Supervised learning basics",   type: "video", order: 1, duration: 80, resources: [],                                                            isFree: true,  createdAt: ISODate("2024-03-20") },
  { courseId: mlC,      title: "Model Evaluation",          content: "Accuracy and precision",       type: "video", order: 2, duration: 65, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-21") },
  { courseId: mlC,      title: "Decision Trees",            content: "Tree-based models",            type: "video", order: 3, duration: 75, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-22") },
  { courseId: dockerC,  title: "Docker Basics",             content: "Containers explained",         type: "video", order: 1, duration: 60, resources: [],                                                            isFree: true,  createdAt: ISODate("2024-04-05") },
  { courseId: dockerC,  title: "Kubernetes Intro",          content: "Pods and deployments",         type: "video", order: 2, duration: 85, resources: [],                                                            isFree: false, createdAt: ISODate("2024-04-06") },
  { courseId: dockerC,  title: "Docker Compose",            content: "Multi-container apps",         type: "video", order: 3, duration: 55, resources: [],                                                            isFree: false, createdAt: ISODate("2024-04-07") },
  { courseId: flutterC, title: "Flutter Setup",             content: "Install and first app",        type: "video", order: 1, duration: 50, resources: [],                                                            isFree: true,  createdAt: ISODate("2024-03-12") },
  { courseId: flutterC, title: "State Management",          content: "Provider package",             type: "video", order: 2, duration: 65, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-13") },
  { courseId: flutterC, title: "Navigation in Flutter",     content: "Routing between screens",      type: "video", order: 3, duration: 55, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-14") },
  { courseId: pyC,      title: "Pandas Basics",             content: "DataFrames and filtering",     type: "video", order: 1, duration: 70, resources: [],                                                            isFree: true,  createdAt: ISODate("2024-02-05") },
  { courseId: pyC,      title: "Data Visualization",        content: "Matplotlib and seaborn",       type: "video", order: 2, duration: 60, resources: [],                                                            isFree: false, createdAt: ISODate("2024-02-06") },
  { courseId: pyC,      title: "Working with CSV",          content: "Import and clean data",        type: "text",  order: 3, duration: 40, resources: [],                                                            isFree: false, createdAt: ISODate("2024-02-07") },
  { courseId: mongoC,   title: "Aggregation Pipeline",      content: "Group and transform data",     type: "video", order: 5, duration: 70, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-05") },
  { courseId: reactC,   title: "Context API",               content: "Avoid prop drilling",          type: "video", order: 4, duration: 45, resources: [],                                                            isFree: false, createdAt: ISODate("2024-01-28") },
  { courseId: fsC,      title: "MongoDB with Mongoose",     content: "Database integration",         type: "video", order: 4, duration: 80, resources: [],                                                            isFree: false, createdAt: ISODate("2024-02-18") },
  { courseId: dockerC,  title: "CI/CD with Docker",         content: "Automate builds",              type: "video", order: 4, duration: 70, resources: [],                                                            isFree: false, createdAt: ISODate("2024-04-08") },
  { courseId: mlC,      title: "K-Nearest Neighbors",       content: "Classification algorithm",     type: "video", order: 4, duration: 60, resources: [],                                                            isFree: false, createdAt: ISODate("2024-03-23") }
])

print("lessons: " + db.lessons.countDocuments())

// save student ids
const alice  = db.users.findOne({ email: "alice@email.com"  })._id
const thomas = db.users.findOne({ email: "thomas@email.com" })._id
const sara   = db.users.findOne({ email: "sara@email.com"   })._id
const carlos = db.users.findOne({ email: "carlos@email.com" })._id
const amira  = db.users.findOne({ email: "amira@email.com"  })._id
const rayan  = db.users.findOne({ email: "rayan@email.com"  })._id
const jade   = db.users.findOne({ email: "jade@email.com"   })._id
const yusuf  = db.users.findOne({ email: "yusuf@email.com"  })._id
const lea    = db.users.findOne({ email: "lea@email.com"    })._id
const mehdi  = db.users.findOne({ email: "mehdi@email.com"  })._id

// save lesson ids for progress arrays
const l1 = db.lessons.findOne({ title: "What is MongoDB"       })._id
const l2 = db.lessons.findOne({ title: "CRUD Operations"       })._id
const l3 = db.lessons.findOne({ title: "useState and useEffect"})._id
const l4 = db.lessons.findOne({ title: "Redux Toolkit"         })._id

// ── ENROLLMENTS (25) ──────────────────────────────────────

db.enrollments.insertMany([
  { userId: alice,  courseId: mongoC,   status: "active",    progress: { completedLessons: [l1,l2], percentage: 40,  lastAccessedAt: ISODate("2024-12-01") }, payment: { amount: 49.99, method: "card",   paidAt: ISODate("2024-06-15") }, enrolledAt: ISODate("2024-06-15"), completedAt: null },
  { userId: alice,  courseId: reactC,   status: "completed", progress: { completedLessons: [l3,l4], percentage: 100, lastAccessedAt: ISODate("2024-11-28") }, payment: { amount: 69.99, method: "card",   paidAt: ISODate("2024-07-01") }, enrolledAt: ISODate("2024-07-01"), completedAt: ISODate("2024-11-28") },
  { userId: alice,  courseId: htmlC,    status: "completed", progress: { completedLessons: [],       percentage: 100, lastAccessedAt: ISODate("2024-09-10") }, payment: { amount: 0,     method: "free",   paidAt: ISODate("2024-04-20") }, enrolledAt: ISODate("2024-04-20"), completedAt: ISODate("2024-09-10") },
  { userId: thomas, courseId: htmlC,    status: "completed", progress: { completedLessons: [],       percentage: 100, lastAccessedAt: ISODate("2024-10-05") }, payment: { amount: 0,     method: "free",   paidAt: ISODate("2024-05-01") }, enrolledAt: ISODate("2024-05-01"), completedAt: ISODate("2024-10-05") },
  { userId: thomas, courseId: fsC,      status: "active",    progress: { completedLessons: [],       percentage: 30,  lastAccessedAt: ISODate("2024-12-02") }, payment: { amount: 69.99, method: "paypal", paidAt: ISODate("2024-08-10") }, enrolledAt: ISODate("2024-08-10"), completedAt: null },
  { userId: sara,   courseId: dockerC,  status: "active",    progress: { completedLessons: [],       percentage: 60,  lastAccessedAt: ISODate("2024-12-04") }, payment: { amount: 64.99, method: "card",   paidAt: ISODate("2024-10-01") }, enrolledAt: ISODate("2024-10-01"), completedAt: null },
  { userId: sara,   courseId: mlC,      status: "active",    progress: { completedLessons: [],       percentage: 20,  lastAccessedAt: ISODate("2024-12-03") }, payment: { amount: 79.99, method: "card",   paidAt: ISODate("2024-09-15") }, enrolledAt: ISODate("2024-09-15"), completedAt: null },
  { userId: sara,   courseId: htmlC,    status: "completed", progress: { completedLessons: [],       percentage: 100, lastAccessedAt: ISODate("2024-10-20") }, payment: { amount: 0,     method: "free",   paidAt: ISODate("2024-06-01") }, enrolledAt: ISODate("2024-06-01"), completedAt: ISODate("2024-10-20") },
  { userId: carlos, courseId: mongoC,   status: "completed", progress: { completedLessons: [l1,l2], percentage: 100, lastAccessedAt: ISODate("2024-11-15") }, payment: { amount: 49.99, method: "card",   paidAt: ISODate("2024-05-20") }, enrolledAt: ISODate("2024-05-20"), completedAt: ISODate("2024-11-15") },
  { userId: carlos, courseId: dockerC,  status: "cancelled", progress: { completedLessons: [],       percentage: 0,   lastAccessedAt: ISODate("2024-07-01") }, payment: { amount: 64.99, method: "card",   paidAt: ISODate("2024-07-01") }, enrolledAt: ISODate("2024-07-01"), completedAt: null },
  { userId: carlos, courseId: reactC,   status: "paused",    progress: { completedLessons: [],       percentage: 25,  lastAccessedAt: ISODate("2024-09-10") }, payment: { amount: 69.99, method: "card",   paidAt: ISODate("2024-08-01") }, enrolledAt: ISODate("2024-08-01"), completedAt: null },
  { userId: amira,  courseId: mlC,      status: "active",    progress: { completedLessons: [],       percentage: 50,  lastAccessedAt: ISODate("2024-12-01") }, payment: { amount: 79.99, method: "card",   paidAt: ISODate("2024-09-15") }, enrolledAt: ISODate("2024-09-15"), completedAt: null },
  { userId: amira,  courseId: pyC,      status: "completed", progress: { completedLessons: [],       percentage: 100, lastAccessedAt: ISODate("2024-11-30") }, payment: { amount: 44.99, method: "paypal", paidAt: ISODate("2024-07-10") }, enrolledAt: ISODate("2024-07-10"), completedAt: ISODate("2024-11-30") },
  { userId: rayan,  courseId: mongoC,   status: "completed", progress: { completedLessons: [l1,l2], percentage: 100, lastAccessedAt: ISODate("2024-09-01") }, payment: { amount: 49.99, method: "card",   paidAt: ISODate("2024-04-01") }, enrolledAt: ISODate("2024-04-01"), completedAt: ISODate("2024-09-01") },
  { userId: rayan,  courseId: fsC,      status: "active",    progress: { completedLessons: [],       percentage: 60,  lastAccessedAt: ISODate("2024-12-10") }, payment: { amount: 69.99, method: "paypal", paidAt: ISODate("2024-11-10") }, enrolledAt: ISODate("2024-11-10"), completedAt: null },
  { userId: rayan,  courseId: reactC,   status: "active",    progress: { completedLessons: [l3,l4], percentage: 75,  lastAccessedAt: ISODate("2024-12-08") }, payment: { amount: 69.99, method: "card",   paidAt: ISODate("2024-11-01") }, enrolledAt: ISODate("2024-11-01"), completedAt: null },
  { userId: jade,   courseId: reactC,   status: "active",    progress: { completedLessons: [l3],    percentage: 50,  lastAccessedAt: ISODate("2024-12-09") }, payment: { amount: 69.99, method: "card",   paidAt: ISODate("2024-11-05") }, enrolledAt: ISODate("2024-11-05"), completedAt: null },
  { userId: jade,   courseId: htmlC,    status: "active",    progress: { completedLessons: [],       percentage: 50,  lastAccessedAt: ISODate("2024-12-01") }, payment: { amount: 0,     method: "free",   paidAt: ISODate("2024-10-01") }, enrolledAt: ISODate("2024-10-01"), completedAt: null },
  { userId: yusuf,  courseId: flutterC, status: "active",    progress: { completedLessons: [],       percentage: 50,  lastAccessedAt: ISODate("2024-11-28") }, payment: { amount: 54.99, method: "card",   paidAt: ISODate("2024-09-20") }, enrolledAt: ISODate("2024-09-20"), completedAt: null },
  { userId: yusuf,  courseId: mlC,      status: "cancelled", progress: { completedLessons: [],       percentage: 0,   lastAccessedAt: ISODate("2024-08-01") }, payment: { amount: 79.99, method: "card",   paidAt: ISODate("2024-08-01") }, enrolledAt: ISODate("2024-08-01"), completedAt: null },
  { userId: lea,    courseId: fsC,      status: "active",    progress: { completedLessons: [],       percentage: 65,  lastAccessedAt: ISODate("2024-12-07") }, payment: { amount: 69.99, method: "paypal", paidAt: ISODate("2024-10-01") }, enrolledAt: ISODate("2024-10-01"), completedAt: null },
  { userId: lea,    courseId: mongoC,   status: "cancelled", progress: { completedLessons: [],       percentage: 0,   lastAccessedAt: ISODate("2024-06-01") }, payment: { amount: 49.99, method: "card",   paidAt: ISODate("2024-06-01") }, enrolledAt: ISODate("2024-06-01"), completedAt: null },
  { userId: mehdi,  courseId: pyC,      status: "active",    progress: { completedLessons: [],       percentage: 40,  lastAccessedAt: ISODate("2024-12-06") }, payment: { amount: 44.99, method: "card",   paidAt: ISODate("2024-10-20") }, enrolledAt: ISODate("2024-10-20"), completedAt: null },
  { userId: mehdi,  courseId: mongoC,   status: "active",    progress: { completedLessons: [l1],    percentage: 20,  lastAccessedAt: ISODate("2024-12-05") }, payment: { amount: 49.99, method: "card",   paidAt: ISODate("2024-11-15") }, enrolledAt: ISODate("2024-11-15"), completedAt: null },
  { userId: carlos, courseId: pyC,      status: "active",    progress: { completedLessons: [],       percentage: 35,  lastAccessedAt: ISODate("2024-11-25") }, payment: { amount: 44.99, method: "paypal", paidAt: ISODate("2024-09-01") }, enrolledAt: ISODate("2024-09-01"), completedAt: null }
])

print("enrollments: " + db.enrollments.countDocuments())

// ── REVIEWS (20) ───────────────────────────────────────────

db.reviews.insertMany([
  { userId: alice,  courseId: reactC,   rating: 5, title: "Best React course!",       comment: "Really clear, the hooks section helped me a lot.",          isVerified: true,  helpfulCount: 34, createdAt: ISODate("2024-12-01"), updatedAt: null },
  { userId: carlos, courseId: mongoC,   rating: 5, title: "Great MongoDB intro",       comment: "I use MongoDB at work now thanks to this course.",           isVerified: true,  helpfulCount: 28, createdAt: ISODate("2024-11-20"), updatedAt: ISODate("2024-11-22") },
  { userId: rayan,  courseId: mongoC,   rating: 4, title: "Solid beginner course",     comment: "Good content, would love more exercises.",                   isVerified: true,  helpfulCount: 15, createdAt: ISODate("2024-09-05"), updatedAt: null },
  { userId: amira,  courseId: mlC,      rating: 5, title: "ML finally makes sense",    comment: "Marc explains algorithms really well.",                      isVerified: false, helpfulCount: 19, createdAt: ISODate("2024-11-15"), updatedAt: null },
  { userId: amira,  courseId: pyC,      rating: 5, title: "Pandas made easy",          comment: "I struggled with pandas for months, this fixed that.",       isVerified: true,  helpfulCount: 22, createdAt: ISODate("2024-12-01"), updatedAt: null },
  { userId: thomas, courseId: htmlC,    rating: 5, title: "Best free course",          comment: "Can't believe this is free, very complete.",                 isVerified: true,  helpfulCount: 45, createdAt: ISODate("2024-10-10"), updatedAt: null },
  { userId: sara,   courseId: dockerC,  rating: 5, title: "Docker finally clear",      comment: "Went from zero to running my own cluster.",                  isVerified: false, helpfulCount: 31, createdAt: ISODate("2024-11-10"), updatedAt: null },
  { userId: jade,   courseId: reactC,   rating: 5, title: "Amazing teacher",           comment: "Sophie explains everything so well.",                        isVerified: false, helpfulCount: 25, createdAt: ISODate("2024-12-08"), updatedAt: null },
  { userId: alice,  courseId: htmlC,    rating: 4, title: "Good foundation",           comment: "The flexbox section was excellent.",                         isVerified: true,  helpfulCount: 10, createdAt: ISODate("2024-09-15"), updatedAt: null },
  { userId: yusuf,  courseId: flutterC, rating: 5, title: "Flutter makes sense now",   comment: "The widget tree explanation is the best I have seen.",       isVerified: false, helpfulCount: 18, createdAt: ISODate("2024-11-25"), updatedAt: null },
  { userId: rayan,  courseId: fsC,      rating: 5, title: "Got me my first job",       comment: "After finishing this I landed a junior dev role.",           isVerified: false, helpfulCount: 52, createdAt: ISODate("2024-12-10"), updatedAt: null },
  { userId: mehdi,  courseId: pyC,      rating: 4, title: "Good intro to data",        comment: "Well structured, a few more advanced topics would be nice.", isVerified: false, helpfulCount: 7,  createdAt: ISODate("2024-11-28"), updatedAt: null },
  { userId: carlos, courseId: dockerC,  rating: 3, title: "Good but needs more depth", comment: "Covers basics but skips some Kubernetes concepts.",          isVerified: false, helpfulCount: 6,  createdAt: ISODate("2024-09-15"), updatedAt: null },
  { userId: sara,   courseId: mlC,      rating: 4, title: "Very practical",            comment: "Liked the notebook exercises a lot.",                        isVerified: false, helpfulCount: 12, createdAt: ISODate("2024-11-20"), updatedAt: null },
  { userId: lea,    courseId: fsC,      rating: 4, title: "Very complete",             comment: "Building a real app from scratch was super helpful.",        isVerified: false, helpfulCount: 9,  createdAt: ISODate("2024-11-20"), updatedAt: null },
  { userId: thomas, courseId: fsC,      rating: 4, title: "Great foundation",          comment: "The Express and React section is really good.",              isVerified: false, helpfulCount: 8,  createdAt: ISODate("2024-10-15"), updatedAt: null },
  { userId: sara,   courseId: htmlC,    rating: 4, title: "Perfect for beginners",     comment: "Clear and easy to follow.",                                  isVerified: true,  helpfulCount: 11, createdAt: ISODate("2024-10-25"), updatedAt: null },
  { userId: carlos, courseId: reactC,   rating: 4, title: "Good React content",        comment: "The Redux part was my favorite section.",                    isVerified: false, helpfulCount: 14, createdAt: ISODate("2024-10-01"), updatedAt: null },
  { userId: jade,   courseId: htmlC,    rating: 3, title: "Decent but basic",          comment: "Good for total beginners but I knew some HTML already.",     isVerified: false, helpfulCount: 4,  createdAt: ISODate("2024-11-05"), updatedAt: null },
  { userId: mehdi,  courseId: mongoC,   rating: 4, title: "Clear explanations",        comment: "Fatima really knows her stuff, enjoyed every lesson.",       isVerified: false, helpfulCount: 9,  createdAt: ISODate("2024-12-04"), updatedAt: null }
])

print("reviews: " + db.reviews.countDocuments())
print("✅ learnhub database is ready!")
