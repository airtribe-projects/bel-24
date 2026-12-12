const coursesList = [
    {
        id: 1,
        name: 'node.js',
        rating: 4.5,
        description: "Learn node js",
        instructions: "JC",
        difficulty: "Begineer",
        price: 200
    },
    {
        id: 2,
        name: 'React.js',
        rating: 4.5,
        description: "Learn React js",
        instructions: "JC",
        difficulty: "Begineer",
        price: 200
    },
    {
        id: 3,
        name: 'node.js',
        rating: 4.5,
        description: "Learn node js",
        instructions: "JC",
        difficulty: "Begineer",
        price: 200
    }
]

const find = () => {
    return coursesList;
}

const create = (course) => {
    const dbCourse = {...course};
    dbCourse.id = coursesList.length + 1;
    coursesList.push(dbCourse);
    return dbCourse;  
};

const findById = (courseId) => {
    const course = coursesList.find(c => c.id === courseId);
    if (!course) throw new Error("Course not found");
    return course;
}

const courses = {
    find: find,
    create: create,
    findById: findById
}

module.exports = courses;