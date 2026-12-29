const navigation = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'projects', label: 'Projects' },
  { id: 'tasks', label: 'My Tasks' },
  { id: 'progress', label: 'Progress' },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>DevTrack</h2>
        <p>Developer workspace</p>
      </div>

      <div className="sidebar-navigation">
        <p className="navigation-label">WORKSPACE</p>

        {navigation.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <p>DevTrack v1.0</p>
      </div>
    </aside>
  )
}

export default Sidebar