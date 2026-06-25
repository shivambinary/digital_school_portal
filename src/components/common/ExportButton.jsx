function ExportButton({ label = "Export Report" }) {
  const handleExport = () => {
    alert(`${label} Download Started`);
  };

  return (
    <button
      onClick={handleExport}
      className="bg-green-600 text-white px-4 py-2 rounded-xl"
    >
      {label}
    </button>
  );
}

export default ExportButton;