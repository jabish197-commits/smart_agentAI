import CountUp from "react-countup";

function StatCard({
  icon,
  value,
  suffix = "",
  prefix = "",
  label,
}) {
  return (
    <div className="stat-card">

      <div className="stat-icon">
        {icon}
      </div>

      <h2>
        {prefix}
        {value}
        {suffix}
      </h2>

      <p>{label}</p>

    </div>
  );
}

export default StatCard;