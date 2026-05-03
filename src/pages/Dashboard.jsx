 import { useEffect, useState } from "react";
import { getApplications } from "../services/api";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardCards from "../components/DashboardCards";
import ApplicationTable from "../components/ApplicationTable";
import AddApplicationForm from "../components/AddApplicationForm";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    const res = await getApplications();
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex h-screen">
      <Sidebar setShowForm={setShowForm} />

      <div className="flex-1 flex flex-col">
        <Topbar setData={setData} />

        <div className="p-6 space-y-6">
          <DashboardCards data={data} />
          <ApplicationTable data={data} refresh={fetchData} />
        </div>
      </div>

      {showForm && (
        <AddApplicationForm
          onClose={() => setShowForm(false)}
          refresh={fetchData}
        />
      )}
    </div>
  );
}