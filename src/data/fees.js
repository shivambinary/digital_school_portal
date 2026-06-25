export const feeRecords = Array.from({ length: 900 }, (_, i) => ({
  id: i + 1,
  studentId: `ST${1000 + (i % 524)}`,
  amount: Math.floor(Math.random() * 5000) + 8000,
  status: i % 4 === 0 ? "Pending" : "Paid",
}));

export const feeData = {
  studentName: "Aarav Sharma",
  class: "10-A",
  pendingFee: 12500,
  paidFee: 48000,
  attendance: 94,
};

export const paymentHistory = [
  { month: "Jan", amount: 12000, status: "Paid" },
  { month: "Feb", amount: 12000, status: "Paid" },
  { month: "Mar", amount: 12000, status: "Paid" },
  { month: "Apr", amount: 12500, status: "Pending" },
];