import { useState } from 'react';
import { useStore } from '../store/StoreContext.jsx';

export default function TaskForm() {
  const [text, setText] = useState('');
  const { add } = useStore();

  function handleSubmit(e) {
    e.preventDefault(); // без этого страница перезагрузится
    if (text.trim() === '') return; // пустую задачу не добавляем
    add(text.trim());
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Новая задача"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
