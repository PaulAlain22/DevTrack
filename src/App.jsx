import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import StatCard from './components/StatCard'
import TaskList from './components/TaskList'
import './App.css'

const initialTasks = [
  {
    id: 1,
    name: 'Build authentication interface',
    project: 'MboaMoney',
    deadline: 'Dec 30, 2026',
    status: 'In Progress',
  },
  {
    id: 2,
    name: 'Fix dashboard responsiveness',
    project: 'DevTrack',
    deadline: 'Dec 31, 2026',
    status: 'Pending',
  },
  {
    id: 3,
    name: 'Review API documentation',
    project: 'StudyPocket',
    deadline: 'Jan 02, 2027',
    status: 'Completed',
  },
  {
    id: 4,
    name: 'Improve application performance',
    project: 'SEO Practice',
    deadline: 'Jan 05, 2027',
    status: 'Pending',
  },
]

const projects = [
  {
    id: 1,
    name: 'MboaMoney',
    category: 'Personal Finance',
    description: 'A personal finance management application.',
    progress: 75,
    status: 'In Progress',
  },
  {
    id: 2,
    name: 'DevTrack',
    category: 'Developer Productivity',
    description: 'A workspace for managing development projects.',
    progress: 60,
    status: 'In Progress',
  },
  {
    id: 3,
    name: 'StudyPocket',
    category: 'Education',
    description: 'An accessible learning platform for students.',
    progress: 45,
    status: 'In Progress',
  },
  {
    id: 4,
    name: 'SEO Practice',
    category: 'Web Development',
    description: 'A website analysis and SEO improvement tool.',
    progress: 90,
    status: 'Almost Complete',
  },
]

const pageInformation = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Welcome back, Paul Alain. Here is your workspace overview.',
  },
  projects: {
    title: 'Projects',
    subtitle: 'Manage and monitor your development projects.',
  },
  tasks: {
    title: 'My Tasks',
    subtitle: 'Keep track of your daily development activities.',
  },
  progress: {
    title: 'Progress',
    subtitle: 'Review your overall development progress.',
  },
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [tasks, setTasks] = useState(initialTasks)

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const pendingTasks = tasks.filter(
    (task) => task.status !== 'Completed'
  ).length

  const completionRate = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: 'Completed' }
          : task
      )
    )
  }

  const page = pageInformation[activePage]

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Header title={page.title} subtitle={page.subtitle} />

        <div className="dashboard-content">
          {activePage === 'dashboard' && (
            <>
              <section className="section-heading">
                <h2>Workspace Overview</h2>
                <p>A summary of your current development activities.</p>
              </section>

              <section className="stats-grid">
                <StatCard
                  title="Total Projects"
                  value={projects.length}
                  description="Projects in your workspace"
                />

                <StatCard
                  title="Active Tasks"
                  value={pendingTasks}
                  description="Tasks awaiting completion"
                />

                <StatCard
                  title="Completed Tasks"
                  value={completedTasks}
                  description="Tasks successfully completed"
                />

                <StatCard
                  title="Completion Rate"
                  value={`${completionRate}%`}
                  description="Overall task completion"
                />
              </section>

              <TaskList
                tasks={tasks}
                onToggleTask={toggleTask}
                onViewAll={() => setActivePage('tasks')}
              />
            </>
          )}

          {activePage === 'projects' && (
            <section className="page-section">
              <div className="section-heading">
                <h2>Your Projects</h2>
                <p>Projects currently in your workspace.</p>
              </div>

              <div className="projects-grid">
                {projects.map((project) => (
                  <article className="project-card" key={project.id}>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="progress-label">
                      <span>Project progress</span>
                      <strong>{project.progress}%</strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>

                    <span className="project-status">
                      {project.status}
                    </span>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activePage === 'tasks' && (
            <TaskList
              tasks={tasks}
              onToggleTask={toggleTask}
              onViewAll={() => setActivePage('dashboard')}
              showAll
            />
          )}

          {activePage === 'progress' && (
            <section className="page-section">
              <div className="section-heading">
                <h2>Development Progress</h2>
                <p>Your current task completion statistics.</p>
              </div>

              <div className="progress-overview">
                <div className="progress-summary">
                  <p>Overall completion rate</p>
                  <h2>{completionRate}%</h2>
                  <div className="progress-track large">
                    <div
                      className="progress-fill"
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                </div>

                <div className="progress-details">
                  <div>
                    <span>Completed tasks</span>
                    <strong>{completedTasks}</strong>
                  </div>
                  <div>
                    <span>Remaining tasks</span>
                    <strong>{pendingTasks}</strong>
                  </div>
                  <div>
                    <span>Total tasks</span>
                    <strong>{tasks.length}</strong>
                  </div>
                </div>
              </div>

              <div className="section-heading project-progress-heading">
                <h2>Project Progress</h2>
                <p>Progress across your current projects.</p>
              </div>

              <div className="project-progress-list">
                {projects.map((project) => (
                  <div className="project-progress-item" key={project.id}>
                    <div>
                      <strong>{project.name}</strong>
                      <span>{project.progress}%</span>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App