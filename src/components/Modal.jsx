import { useEffect } from 'react';

export default function Modal({ onConfirm, onCancel }) {
  // закрытие по Esc
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onCancel();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div className="modal" onClick={onCancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <p>Удалить задачу?</p>
        <button className="confirm" onClick={onConfirm}>Да, удалить</button>
        <button onClick={onCancel}>Отмена</button>
      </div>
    </div>
  );
}
