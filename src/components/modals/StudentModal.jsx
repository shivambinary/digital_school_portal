function StudentModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[500px]">
        <h2 className="text-2xl font-bold mb-4">Student Details</h2>

        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Class:</strong> {student.class}</p>

        <button
          onClick={onClose}
          className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-xl"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default StudentModal;