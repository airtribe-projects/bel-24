## Question 1
According to REST architectural constraints, which statement correctly distinguishes between `PUT` and `PATCH` methods for updating an existing resource?

A. `PUT` replaces the entire target resource representation and must be idempotent, while `PATCH` applies partial modifications and is not inherently guaranteed to be idempotent  
B. `PUT` applies partial updates and is non-idempotent, while `PATCH` replaces the entire resource and is idempotent  
C. Both `PUT` and `PATCH` must always replace the complete resource state and are strictly safe methods  
D. `PATCH` is idempotent and safe, whereas `PUT` is neither safe nor idempotent  

(A)


## Question 2
You need to design a RESTful API to retrieve active students enrolled in a specific course `1234`, sorted by enrollment date in descending order. Which endpoint design adheres best to REST conventions separating resource hierarchy from filtering and sorting?

A. `POST /api/v1/courses/1234/getEnrolledStudents?status=active&sort=desc`  
B. `GET /api/v1/courses/1234/students/active/sortedByDateDesc`  
C. `GET /api/v1/courses/1234/students?status=active&sort=-enrolledAt`  
D. `GET /api/v1/getStudentsByCourseId/1234?filter=active`  

(C)

## Question 3
When a client successfully creates a new course resource using `POST /api/v1/courses`, which HTTP status code and response header combination complies most strictly with REST standards?

A. Status `200 OK`
B. Status `201 Created` 
C. Status `204 No Content`
D. Status `202 Accepted`

(B)

## Question 4
An Express server mounts `app.use(express.json())`. A client sends a `POST` request with body `{"name":"Backend Launchpad"}`, but inside the route handler, `req.body` is unexpectedly `undefined`. What is the most likely cause?

A. The Express server was started without `--inspect-brk` enabled  
B. The route handler was defined using an arrow function instead of a `function` keyword  
C. The client omitted the request header `Content-Type: application/json` or specified an incompatible Content-Type  
D. `req.body` is only populated if the router has `{ mergeParams: true }` enabled  

(C)

## Question 5
An Express route is defined as:

```javascript
app.get('/api/v1/courses/:category', (req, res) => {
  res.json({ params: req.params, query: req.query });
});
```

If a client sends an HTTP request `GET /api/v1/courses?category=backend&sort=asc`, what will be the value of `req.params` and `req.query`?

A. `req.params = { category: 'backend' }`, `req.query = { sort: 'asc' }`  
B. `req.params = {}`, `req.query = { category: 'backend', sort: 'asc' }`  
C. `req.params = { category: 'backend', sort: 'asc' }`, `req.query = {}`  
D. `req.params = {}`, `req.query = {}` (query strings are stripped when optional params are used)  
(B)

