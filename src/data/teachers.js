const teacherNames = [
  "Priya Verma",
  "Ankit Sharma",
  "Neha Singh",
  "Ravi Kumar",
  "Aman Gupta"
];

export const teachers = Array.from({ length: 42 }, (_, i) => ({
  id: `TC${2000 + i}`,
  name: `${teacherNames[i % teacherNames.length]} ${i + 1}`,
  subject: ["Math", "Physics", "Chemistry", "English"][i % 4],
}));

export const students = Array.from({ length: 60 }, (_, i) => ({
  roll: i + 1,
  name: `Student ${i + 1}`,
  attendance: i % 7 === 0 ? "Absent" : "Present",
}));