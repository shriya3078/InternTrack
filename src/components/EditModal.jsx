import { useState } from "react";
import { updateApplication } from "../services/api";

export default function EditModal({ app, onClose, refresh }) {
  const [form, setForm] = useState(app);

  const handleUpdate = async () => {
    await updateApplication(form);
    refresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-gray-800 p-5 rounded text-white">
        <input value={form.companyName}
          onChange={e => setForm({...form, companyName: e.target.value})} />

        <input value={form.role}
          onChange={e => setForm({...form, role: e.target.value})} />

        <button onClick={handleUpdate}>Update</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}