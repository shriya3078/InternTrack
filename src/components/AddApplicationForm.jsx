import { useState } from "react";
import { addApplication } from "../services/api";

export default function AddApplicationForm({ onClose, refresh }) {
  const [form, setForm] = useState({
    companyName: "",
    role: "",
    location: "",
    status: "",
    applicationDate: "",
    deadlineDate: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addApplication(form);
    refresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-5 rounded text-white space-y-2">
        <input placeholder="Company"
          onChange={e => setForm({...form, companyName: e.target.value})} />

        <input placeholder="Role"
          onChange={e => setForm({...form, role: e.target.value})} />

        <input type="date"
          onChange={e => setForm({...form, applicationDate: e.target.value})} />

        <input type="date"
          onChange={e => setForm({...form, deadlineDate: e.target.value})} />

        <button type="submit">Add</button>
        <button onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
}