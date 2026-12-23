const card = [
    {"name": "dhamo", "age": 25, "city": "New York"},
    {"name": "mahek", "age": 30, "city": "Los Angeles"},
    {"name": "karan", "age": 35, "city": "india"},
    {"name": "dhruv", "age": 28, "city": "london"},
    {"name": "param", "age": 32, "city": "usa"}
];

const results = card.map(card => {
    return {
       ...card,
       status: card.age >= 30 ? "Senior" : "Junior"
    };
});

const seniorMembers = results.filter(card => card.status === "Senior");

const totalAge = seniorMembers.reduce((total, card) => total + card.age, 0);

console.log("Members with Senior status:", seniorMembers);