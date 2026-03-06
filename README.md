# LearnHub — MongoDB Project

## Run the project

```bash
# 1 - seed the database
mongosh "mongodb://localhost:27017" seed.mongosh.js

# 2 - run the queries
mongosh "mongodb://localhost:27017" queries.mongosh.js

# 3 - start the API
cd api
npm install
node server.js
```

## Collections

| Collection  | Documents |
|-------------|-----------|
| users       | 20        |
| courses     | 15        |
| lessons     | 30        |
| enrollments | 25        |
| reviews     | 20        |

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/users | create user |
| GET | /api/users | get all users |
| GET | /api/users/:id | get one user |
| PATCH | /api/users/:id | update user |
| PUT | /api/users/:id/profile | upsert profile |
| DELETE | /api/users/:id | delete user |
| GET | /api/users/:id/dashboard | user dashboard |
| POST | /api/courses/bulk | insert many courses |
| GET | /api/courses | get courses with filters |
| GET | /api/courses/:id | get one course |
| PATCH | /api/courses/:id | update course |
| DELETE | /api/courses/:id | cascade delete |
| POST | /api/enrollments | enroll user |
| GET | /api/enrollments | get enrollments |
| PATCH | /api/enrollments/:id/progress | mark lesson complete |
| PATCH | /api/enrollments/:id | update status |
| POST | /api/reviews | add review |
| GET | /api/reviews | get reviews |
| DELETE | /api/reviews/:id | delete review |

## Operators used

`$set` `$inc` `$push` `$pull` `$gte` `$lte` `$lt` `$in` `$nin` `$ne` `$and` `$or` `$exists` `upsert`
