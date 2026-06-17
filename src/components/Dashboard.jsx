import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProfile, logout } from '../api/auth'
import { getTasks } from '../api/tasks'
import { IconLogout, IconClipboard, IconPlus, IconSpinner, IconList } from './Icons'
import TaskList from './TaskList'
import TaskForm from './TaskForm'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    getProfile()
      .then((data) => {
        setUser(data)
        return getTasks()
      })
      .then((data) => setTasks(data))
      .catch(() => navigate('/login'))
      .finally(() => setLoading(false))
  }, [navigate])

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const handleSave = (savedTask) => {
    if (editingTask) {
      setTasks((prev) => prev.map((t) => (t._id === savedTask._id ? savedTask : t)))
    } else {
      setTasks((prev) => [...prev, savedTask])
    }
    setShowForm(false)
    setEditingTask(null)
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const handleDeleted = (id) => {
    setTasks((prev) => prev.filter((t) => t._id !== id))
  }

  const openCreate = () => {
    setEditingTask(null)
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingTask(null)
  }

  if (loading) {
    return (
      <div className="loading-page">
        <IconSpinner />
        Cargando...
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-header-left">
          <div className="brand">
            <IconClipboard />
          </div>
          <h1>{user.username}</h1>
        </div>
        <button className="btn-logout" onClick={handleLogout}>
          <IconLogout />
          Salir
        </button>
      </header>
      <main className="dashboard-main">
        <div className="tasks-header">
          <div className="tasks-header-left">
            <IconList />
            <h2>Mis tareas</h2>
          </div>
          <button className="btn-primary" onClick={openCreate}>
            <IconPlus />
            Nueva tarea
          </button>
        </div>

        <TaskList tasks={tasks} onEdit={handleEdit} onDeleted={handleDeleted} />

        {showForm && (
          <TaskForm
            task={editingTask}
            onSave={handleSave}
            onCancel={closeForm}
          />
        )}
      </main>
    </div>
  )
}
