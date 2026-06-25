const names = [
  "Aarav", "Rahul", "Sneha", "Priya", "Rohan",
  "Ananya", "Kunal", "Meera", "Ishaan", "Neha"
];

const subjects = ["Math", "Science", "English", "Computer"];

export const students = Array.from({ length: 524 }, (_, i) => ({
  id: `ST${1000 + i}`,
  name: `${names[i % names.length]} ${i + 1}`,
  class: `${Math.floor(i / 40) + 1}`,
  attendance: Math.floor(Math.random() * 10) + 90,
  gpa: (Math.random() * 2 + 7).toFixed(1),
}));

export const assignments = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  subject: subjects[i % subjects.length],
  title: `Assignment ${i + 1}`,
  dueDate: `${(i % 28) + 1} Jul`,
  status: i % 3 === 0 ? "Pending" : "Submitted",
}));

export const attendanceData = [
  { month: "Jan", attendance: 92 },
  { month: "Feb", attendance: 94 },
  { month: "Mar", attendance: 96 },
  { month: "Apr", attendance: 93 },
  { month: "May", attendance: 95 },
];

export const notices = [
  "PTM scheduled on 30 June",
  "Science exhibition next week",
  "Library books due in 3 days",
];