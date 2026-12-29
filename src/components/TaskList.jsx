function TaskList({ tasks, onToggleTask, onViewAll, showAll = false }) {
  const displayedTasks = showAll ? tasks : tasks.slice(0, 4)

  return (
    <section className="task-section">
      <div className="task-section-header">
        <div>
          <h2>{showAll ? 'All Tasks' : 'Recent Tasks'}</h2>
          <p>Manage and monitor your development activities.</p>
        </div>

        <button
          className="secondary-button"
          type="button"
          onClick={onViewAll}
        >
          {showAll ? 'Dashboard' : 'View all'}
        </button>
      </div>

      <div className="task-table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {displayedTasks.map((task) => (
              <tr key={task.id}>
                <td className="task-name">{task.name}</td>
                <td>{task.project}</td>
                <td>{task.deadline}</td>
                <td>
                  <span className={`task-status ${task.status.toLowerCase().replace(' ', '-')}`}>
                    {task.status}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="task-action"
                    onClick={() => onToggleTask(task.id)}
                    disabled={task.status === 'Completed'}
                  >
                    {task.status === 'Completed' ? 'Completed' : 'Complete'}
                  </button>
                </td>
              </tr>
            ))}

            {displayedTasks.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">
                  No tasks available yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default TaskList