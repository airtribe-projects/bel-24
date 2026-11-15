# Need to design a course rating RESTFUL Service which suports the following

- Gets the list of the courses and their details
- Gets the details of the course named 1234
- Gets the average ratings of all the students for the course 1234
- Modifies the information of the course with the provided details
- Creates a course with the provided details

Restful service Name: api

<!-- Design the REST API -->
### Get a list of all the courses

GET /api/v1/courses --> REST API

POST /api/v1/getAllcourses --> API


### Get the details of the course named XYZ

GET /api/v1/courses/1234


### Modifies the information of the course with the provided details

PUT api/v1/courses/1234
body: {....}

PATCH api/v1/courses/1234
body: {....}


PUT --> Replace
PATCH --> Update, Worst form an update can be a replace


### Creates a course with the provided details
POST /api/v1/courses 
body: {}


# Gets the average ratings of all the students for the course 1234


1. GET /api/v1/courses/1234/ratings (X)
2. GET /api/v1/courses/1234/averageRatings (Acceptable)
3. GET /api/course/rating/1234 (X)
4. GET /api/v1/average-ratings?courseId=1234
5. GET /api/v1/courses/1234/ratings?avg=true 
6. GET /api/v1/average-ratings?courseId=1234
6. GET /api/v1/ratings?courseId=1234&avg=true

