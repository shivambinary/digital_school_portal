function AssignmentModal({ assignment, onClose, onSubmit }) {
  if (!assignment) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[500px]">
        <h2 className="text-2xl font-bold mb-4">{assignment.title}</h2>

        <p><strong>Subject:</strong> {assignment.subject}</p>
        <p><strong>Due Date:</strong> {assignment.dueDate}</p>
        <p><strong>Status:</strong> {assignment.status}</p>

        <div className="flex gap-4 mt-6">
          <button
            onClick={onSubmit}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            Submit Homework
          </button>

          <button
            onClick={onClose}
            className="bg-gray-200 px-5 py-2 rounded-xl"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default AssignmentModal;