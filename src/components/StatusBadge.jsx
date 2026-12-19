// anader1 - color styles for each claim status
const STYLES = {
  Paid: "bg-mint-100 text-emerald-800",
  Processing: "bg-brand-light text-brand",
  "Not covered": "bg-peach text-orange-800",
};

// anader1 - pill showing a claim's status
export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${STYLES[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
