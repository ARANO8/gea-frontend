import { useState } from 'react'
import { deleteTask } from '../api/tasks'
import { IconEdit, IconTrash, IconCalendar } from './Icons'

export default function TaskList({ tasks, onEdit, onDeleted }) {
  const [deleting, setDeleting] = useState(null)

  const handleDelete = async (id) => {
    setDeleting(id)
    try {
      await deleteTask(id)
      onDeleted(id)
    } catch {
      setDeleting(null)
    }
  }

  if (tasks.length === 0) {
    return <p className="empty-state">No tienes tareas aun. Crea una nueva para empezar.</p>
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className="task-card">
          <div className="task-card-body">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div className="task-meta">
              <IconCalendar />
              {new Date(task.date).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
          </div>
          <div className="task-card-actions">
            <button className="btn-edit" onClick={() => onEdit(task)} title="Editar">
              <IconEdit />
            </button>
            <button
              className="btn-delete"
              onClick={() => handleDelete(task._id)}
              disabled={deleting === task._id}
              title="Eliminar"
            >
              <IconTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
