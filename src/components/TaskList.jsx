import { useStore } from '../store/StoreContext.jsx';

export default function TaskList({ onDelete }) {
  const { tasks, page, perPage } = useStore();

  const start = (page - 1) * perPage;
  const pageTasks = tasks.slice(start, start + perPage);

  return (
    <ul className="task-list">
      {pageTasks.length === 0 && <li className="empty">Задач пока нет</li>}
      {pageTasks.map((task) => (
        <li key={task.id}>
          <span>{task.text}</span>
          <button className="delete-btn" onClick={() => onDelete(task.id)}>
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
