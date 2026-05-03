export default function DashboardCards({ data }) {
  const total = data.length;
  const interviews = data.filter(d => d.status === "Interview").length;
  const offers = data.filter(d => d.status === "Offer").length;
  const rejected = data.filter(d => d.status === "Rejected").length;

  const Card = ({ title, value }) => (
    <div className="bg-gray-800 p-4 rounded">
      <p>{title}</p>
      <h2 className="text-xl">{value}</h2>
    </div>
  );

  return (
    <div className="grid grid-cols-4 gap-4">
      <Card title="Total" value={total} />
      <Card title="Interviews" value={interviews} />
      <Card title="Offers" value={offers} />
      <Card title="Rejected" value={rejected} />
    </div>
  );
}