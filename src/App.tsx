import { useState } from 'react'


type Task = {
  id: number
  title: string
  status: 'todo' | 'doing' | 'done'
}

type ColumnType = 'todo' | 'doing' | 'done'

const columnConfig: Record<ColumnType, { title: string; accent: string; headerBg: string; badge: string; cardBg: string; emptyColor: string }> = {
  todo: {
    title: 'To Do',
    accent:     '#8B4513',
    headerBg:   '#D4A574',
    badge:      '#8B4513',
    cardBg:     '#FDF6E3',
    emptyColor: '#A0856B',
  },
  doing: {
    title: 'In Progress',
    accent:     '#B8540A',
    headerBg:   '#E8845A',
    badge:      '#7A3008',
    cardBg:     '#FEF0E0',
    emptyColor: '#B07050',
  },
  done: {
    title: 'Done',
    accent:     '#4A7C59',
    headerBg:   '#7BA68A',
    badge:      '#2E5C3C',
    cardBg:     '#EDF5EE',
    emptyColor: '#6A9B7A',
  },
}

const vintageStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Lora:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background-color: #2C1A0E;
    background-image:
      radial-gradient(ellipse at 20% 20%, #3D2410 0%, transparent 50%),
      radial-gradient(ellipse at 80% 80%, #1E1008 0%, transparent 50%);
    min-height: 100vh;
  }

  .app-wrapper {
    min-height: 100vh;
    padding: 40px 24px;
    font-family: 'Lora', serif;
    color: #F5E6C8;
    background-color: #2C1A0E;
  }

  .vintage-title {
    font-family: 'Playfair Display', serif;
    font-size: 3rem;
    font-weight: 700;
    text-align: center;
    color: #F5D08A;
    letter-spacing: 0.04em;
    margin-bottom: 4px;
    text-shadow: 2px 2px 0px #1A0D05;
  }

  .vintage-subtitle {
    text-align: center;
    font-size: 0.8rem;
    color: #C4956A;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    margin-bottom: 32px;
    font-family: 'Lora', serif;
  }

  .divider {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-bottom: 32px;
  }

  .divider-line {
    width: 80px;
    height: 1px;
    background: linear-gradient(to right, transparent, #C4956A, transparent);
  }

  .divider-diamond {
    width: 8px;
    height: 8px;
    background: #F5D08A;
    transform: rotate(45deg);
  }

  .input-section {
    max-width: 520px;
    margin: 0 auto 28px auto;
  }

  .input-row {
    display: flex;
    gap: 10px;
  }

  .vintage-input {
    flex: 1;
    padding: 12px 16px;
    background: #F5E6C8;
    border: 2px solid #8B4513;
    border-radius: 4px;
    font-family: 'Lora', serif;
    font-size: 0.95rem;
    color: #2C1A0E;
    outline: none;
    box-shadow: inset 2px 2px 4px rgba(0,0,0,0.15), 3px 3px 0 #5C2D0A;
    transition: border-color 0.2s;
  }

  .vintage-input::placeholder { color: #A0856B; }
  .vintage-input:focus { border-color: #D4A574; }

  .vintage-btn {
    padding: 12px 24px;
    background: #8B4513;
    border: 2px solid #5C2D0A;
    border-radius: 4px;
    font-family: 'Playfair Display', serif;
    font-size: 0.9rem;
    font-weight: 700;
    color: #F5E6C8;
    cursor: pointer;
    box-shadow: 3px 3px 0 #3D1A05;
    transition: all 0.15s;
    letter-spacing: 0.05em;
  }

  .vintage-btn:hover {
    background: #A0522D;
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 #3D1A05;
  }

  .vintage-btn:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 #3D1A05;
  }

  .summary-row {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-bottom: 32px;
    flex-wrap: wrap;
  }

  .summary-badge {
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 0.78rem;
    font-family: 'Lora', serif;
    letter-spacing: 0.1em;
    font-weight: 500;
    border: 1.5px solid;
  }

  .board-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    max-width: 1000px;
    margin: 0 auto;
  }

  @media (max-width: 768px) {
    .board-grid { grid-template-columns: 1fr; }
    .vintage-title { font-size: 2rem; }
  }

  .column-card {
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 4px 4px 0 #1A0D05, 6px 6px 0 rgba(0,0,0,0.3);
    border: 1.5px solid rgba(255,255,255,0.08);
  }

  .column-header {
    padding: 14px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .column-header-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-weight: 700;
    color: #2C1A0E;
    letter-spacing: 0.03em;
  }

  .column-count {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    font-weight: 700;
    color: #F5E6C8;
    font-family: 'Lora', serif;
  }

  .column-body {
    padding: 12px;
    min-height: 180px;
  }

  .empty-state {
    text-align: center;
    padding: 32px 16px;
    font-size: 0.8rem;
    font-style: italic;
    letter-spacing: 0.05em;
    font-family: 'Lora', serif;
  }

  .task-card {
    border-radius: 3px;
    padding: 10px 12px;
    margin-bottom: 8px;
    border: 1px solid rgba(139,69,19,0.2);
    border-left: 3px solid;
    box-shadow: 2px 2px 0 rgba(0,0,0,0.1);
    transition: transform 0.15s, box-shadow 0.15s;
  }

  .task-card:hover {
    transform: translateY(-1px);
    box-shadow: 3px 4px 0 rgba(0,0,0,0.15);
  }

  .task-title {
    font-size: 0.88rem;
    font-family: 'Lora', serif;
    color: #2C1A0E;
    margin-bottom: 8px;
    line-height: 1.4;
  }

  .task-actions {
    display: flex;
    gap: 6px;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .task-card:hover .task-actions { opacity: 1; }

  .action-btn {
    padding: 3px 10px;
    border-radius: 3px;
    font-size: 0.72rem;
    font-family: 'Lora', serif;
    cursor: pointer;
    border: 1px solid;
    transition: all 0.15s;
    letter-spacing: 0.05em;
  }

  .btn-next {
    background: #8B4513;
    color: #F5E6C8;
    border-color: #5C2D0A;
  }
  .btn-next:hover { background: #A0522D; }

  .btn-back {
    background: #C4956A;
    color: #2C1A0E;
    border-color: #8B6343;
  }
  .btn-back:hover { background: #D4A574; }

  .btn-delete {
    background: #7A2020;
    color: #F5E6C8;
    border-color: #5C1515;
    margin-left: auto;
  }
  .btn-delete:hover { background: #9A3030; }
`

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [inputValue, setInputValue] = useState('')

  const addTask = () => {
    if (inputValue.trim() === '') return
    const newTask: Task = {
      id: Date.now(),
      title: inputValue.trim(),
      status: 'todo',
    }
    setTasks([...tasks, newTask])
    setInputValue('')
  }

  const moveTask = (taskId: number, newStatus: ColumnType) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, status: newStatus } : task
    ))
  }

  const deleteTask = (taskId: number) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  const getTasksByStatus = (status: ColumnType) => tasks.filter(t => t.status === status)
  const columns: ColumnType[] = ['todo', 'doing', 'done']

  const summaryStyles = {
    todo:  { background: 'rgba(139,69,19,0.25)', color: '#F5D08A', borderColor: '#8B4513' },
    doing: { background: 'rgba(184,84,10,0.25)',  color: '#FFBA7A', borderColor: '#B8540A' },
    done:  { background: 'rgba(74,124,89,0.25)',  color: '#A8D8A8', borderColor: '#4A7C59' },
  }

  return (
    <>
      <style>{vintageStyles}</style>
      <div className="app-wrapper">

        <h1 className="vintage-title">✦ Todo Board ✦</h1>
        <p className="vintage-subtitle">— ✩✩✩✩✩ —</p>



        <div className="divider">
          <div className="divider-line" />
          <div className="divider-diamond" />
          <div className="divider-line" />
        </div>

        <div className="input-section">
          <div className="input-row">
            <input
              className="vintage-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder="Tulis task baru di sini..."
            />
            <button className="vintage-btn" onClick={addTask}>+ Tambah</button>
          </div>
        </div>

        <div className="summary-row">
          {columns.map(col => (
            <span
              key={col}
              className="summary-badge"
              style={summaryStyles[col]}
            >
              {columnConfig[col].title}: {getTasksByStatus(col).length}
            </span>
          ))}
        </div>

        <div className="board-grid">
          {columns.map(status => {
            const config = columnConfig[status]
            const columnTasks = getTasksByStatus(status)

            return (
              <div key={status} className="column-card">
                <div className="column-header" style={{ background: config.headerBg }}>
                  <span className="column-header-title">{config.title}</span>
                  <span
                    className="column-count"
                    style={{ background: config.badge }}
                  >
                    {columnTasks.length}
                  </span>
                </div>

                <div className="column-body" style={{ background: '#F9EDDA' }}>
                  {columnTasks.length === 0 ? (
                    <p className="empty-state" style={{ color: config.emptyColor }}>
                      ~ Belum ada task ~
                    </p>
                  ) : (
                    columnTasks.map(task => (
                      <div
                        key={task.id}
                        className="task-card"
                        style={{
                          background: config.cardBg,
                          borderLeftColor: config.accent,
                        }}
                      >
                        <p className="task-title">{task.title}</p>
                        <div className="task-actions">
                          {status !== 'todo' && (
                            <button
                              className="action-btn btn-back"
                              onClick={() => moveTask(task.id, status === 'doing' ? 'todo' : 'doing')}
                            >
                              ← Back
                            </button>
                          )}
                          {status !== 'done' && (
                            <button
                              className="action-btn btn-next"
                              onClick={() => moveTask(task.id, status === 'todo' ? 'doing' : 'done')}
                            >
                              Next →
                            </button>
                          )}
                          <button
                            className="action-btn btn-delete"
                            onClick={() => deleteTask(task.id)}
                            style={{ marginLeft: 'auto' }}
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </>
  )
}

export default App


