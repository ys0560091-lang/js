const students = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Priya", marks: 72 },
    { id: 3, name: "Amit", marks: 30 },
    { id: 4, name: "Neha", marks: 90 },
    { id: 5, name: "Raj", marks: 65 },
    { id: 6, name: "Riya", marks: 95 }
];

const search = students.find(s => s.id === 3);
console.log("Student Found:", search);

const above70 = students.filter(s => s.marks > 70);
console.log("Students Above 70:", above70);

const anyFailed = students.some(s => s.marks < 35);
console.log("Any Student Failed:", anyFailed);

const allPassed = students.every(s => s.marks >= 35);
console.log("All Students Passed:", allPassed);

const ranking = [...students].sort((a, b) => b.marks - a.marks);
console.log("Student Ranking:");

ranking.forEach((s, index) => {
    console.log(`${index + 1}. ${s.name} - ${s.marks}`);
});