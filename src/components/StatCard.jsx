function StatCard({ title, value, description, trend }) {
  return (
    <article className="stat-card">
      <p className="stat-title">{title}</p>
      <h3>{value}</h3>
      <div className="stat-bottom">
        <p>{description}</p>
        {trend && <span>{trend}</span>}
      </div>
    </article>
  )
}

export default StatCard