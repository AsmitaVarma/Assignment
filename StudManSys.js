const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },

    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },  

    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },

    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },

    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },

    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];

console.log("All Students:", students);

const details = students.map(s => ({
    name: s.name,
    email: s.email,
    course: s.course
}));
console.log("Student Details:", details);

const mern = students.filter(s => s.course === "MERN Stack");
console.log("MERN Students:",   mern);

const result = students.filter(s => s.marks > 75);
console.log("Students with Marks > 75:", result);

const student = students.find(s => s.id === 3);
console.log("Student with ID 3:", student);

const sorted = students.sort((a, b) => b.marks - a.marks);
console.log("Students with sorted marks: ",sorted);

const names = students.map(s => s.name.toUpperCase());
console.log("Student names in uppercase: ",names);