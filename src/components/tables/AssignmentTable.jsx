import { useState } from "react";

function AssignmentTable({ assignments, onAssignmentClick }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredAssignments = assignments.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All" ? true : item.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="card">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Assignments</h2>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded-lg px-3 py-2"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border rounded-lg px-3 py-2"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Submitted</option>
          </select>
        </div>
      </div>

      <table className="w-full">
        <thead>
          <tr className="text-left border-b">
            <th className="py-3">Subject</th>
            <th>Title</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.map((item, index) => (
            <tr
              key={index}
              className="border-b cursor-pointer hover:bg-slate-50"
              onClick={() => onAssignmentClick(item)}
            >
              <td className="py-3">{item.subject}</td>
              <td>{item.title}</td>
              <td>{item.dueDate}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AssignmentTable;