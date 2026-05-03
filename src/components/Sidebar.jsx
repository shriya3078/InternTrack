export default function Sidebar({ setShowForm }) {
  return (
    <div className="w-60 bg-gray-900 text-white p-5">
      <h1 className="text-xl font-bold mb-6">InternTrack</h1>

      <button
        onClick={() => setShowForm(true)}
        className="bg-purple-600 px-4 py-2 rounded"
      >
        + Add Application
      </button>
    </div>
  );
}