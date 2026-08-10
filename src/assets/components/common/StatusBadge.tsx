type StatusBadgeProps = {
  status: "Active" | "Inactive";
};

function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    Active: "bg-green-100 text-green-800",
    Inactive: "bg-red-100 text-red-800",
  };

  return (
    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
