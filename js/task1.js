const student = [
    {"name": "dhamo", "mark": 85},
    {"name": "mahek", "mark": 90},
    {"name": "karan", "mark": 78},
    {"name": "dhruv", "mark": 92},
    {"name": "param", "mark": 88}
];

const results = student.map(student => {
    return {
       ...student,
       status: student.mark >= 80 ? "Pass" : "Fail"
    };
});

const passedStudents = results.filter(student => student.status === "Pass");

const totalMarks = passedStudents.reduce((total, student) => total + student.mark, 0);
const averageMarks = totalMarks / student.length;

console.log("Students with Pass status:", passedStudents);
console.log("Average Marks of all students:", averageMarks);