export const schoolStats = {
  students: 524,
  teachers: 42,
  revenue: "₹12.8L",
  attendance: "92%",
};

export const studentsList = Array.from({ length: 524 }, (_, i) => ({
  id: `ST${1000 + i}`,
  name: `Student ${i + 1}`,
  class: `${Math.floor(i / 40) + 1}`,
}));

export const staffList = Array.from({ length: 42 }, (_, i) => ({
  id: `TC${2000 + i}`,
  name: `Teacher ${i + 1}`,
  department: ["Math", "Science", "English"][i % 3],
}));