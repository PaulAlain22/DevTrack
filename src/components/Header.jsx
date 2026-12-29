function Header({ title, subtitle }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-profile">
        <span>PA</span>
        <div>
          <h3>Paul Alain</h3>
          <p>Frontend Developer</p>
        </div>
      </div>
    </header>
  )
}

export default Header