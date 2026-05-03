import { useState } from "react";
import { deleteApplication } from "../services/api";
import EditModal from "./EditModal";

export default function ApplicationTable({ data, refresh }) {
  const [editApp, setEditApp] = useState(null);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this application?")) {
      await deleteApplication(id);
      refresh();
    }
  };

  const isNearDeadline = (date) => {
    const diff = (new Date(date) - new Date()) / (1000 * 60 * 60 * 24);
    return diff <= 3 && diff >= 0;
  };

  return (
    <div className="bg-gray-900 p-4 rounded text-white">
      <table className="w-full">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Deadline</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map(app => (
            <tr key={app.id}
              className={isNearDeadline(app.deadlineDate) ? "bg-red-700" : ""}>
              
              <td>{app.companyName}</td>
              <td>{app.role}</td>
              <td>{app.status}</td>
              <td>{app.deadlineDate}</td>

              <td>
                <button onClick={() => setEditApp(app)}>Edit</button>
                <button onClick={() => handleDelete(app.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editApp && (
        <EditModal app={editApp} onClose={() => setEditApp(null)} refresh={refresh}/>
      )}
    </div>
  );
}