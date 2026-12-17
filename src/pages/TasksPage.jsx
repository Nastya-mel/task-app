import { useState } from 'react';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import Pagination from '../components/Pagination.jsx';
import Modal from '../components/Modal.jsx';
import { useStore } from '../store/StoreContext.jsx';

export default function TasksPage() {
  const [taskIdToDelete, setTaskIdToDelete] = useState(null);
  const { remove } = useStore();

  return (
    <section>
      <h1>Мои задачи</h1>
      <TaskForm />
      <TaskList onDelete={setTaskIdToDelete} />
      <Pagination />

      {taskIdToDelete !== null && (
        <Modal
          onConfirm={() => {
            remove(taskIdToDelete);
            setTaskIdToDelete(null);
          }}
          onCancel={() => setTaskIdToDelete(null)}
        />
      )}
    </section>
  );
}
