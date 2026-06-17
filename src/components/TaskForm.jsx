import { useState } from 'react'
import { createTask, updateTask } from '../api/tasks'
import { IconCheck, IconX, IconSpinner } from './Icons'

export default function TaskForm({ task, onSave, onCancel }) {
  const isEditing = !!task
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    date: task?.date ? task.date.slice(0, 16) : '',
  })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const payload = { ...form }
      if (!payload.date) delete payload.date
      const result = isEditing
        ? await updateTask(task._id, payload)
        : await createTask(payload)
      onSave(result)
    } catch (err) {
      setError(err.details?.[0]?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <form className="task-form" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2>{isEditing ? 'Editar tarea' : 'Nueva tarea'}</h2>

        {error && <p className="error-message">{error}</p>}

        <label htmlFor="tf-title">Titulo</label>
        <input id="tf-title" name="title" value={form.title} onChange={handleChange} required placeholder="Nombre de la tarea" />

        <label htmlFor="tf-description">Descripcion</label>
        <textarea id="tf-description" name="description" value={form.description} onChange={handleChange} required placeholder="Describe la tarea..." />

        <label htmlFor="tf-date">Fecha (opcional)</label>
        <input id="tf-date" name="date" type="datetime-local" value={form.date} onChange={handleChange} />

        <div className="task-form-actions">
          <button type="button" className="btn-secondary" onClick={onCancel}>
            <IconX />
            Cancelar
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <IconSpinner /> : <IconCheck />}
            {loading ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear tarea'}
          </button>
        </div>
      </form>
    </div>
  )
}
