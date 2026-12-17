import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [tasks, setTasks] = useState([]); // все задачи
  const [page, setPage] = useState(1);    // текущая страница
  const perPage = 5;                      // задач на одной странице

  const pagesCount = Math.max(1, Math.ceil(tasks.length / perPage));

  // если после удаления страница опустела — откат на последнюю непустую
  useEffect(() => {
    if (page > pagesCount) setPage(pagesCount);
  }, [page, pagesCount]);

  const add = (text) => {
    setTasks((prev) => [...prev, { id: Date.now(), text }]);
  };

  const remove = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const value = { tasks, page, perPage, pagesCount, setPage, add, remove };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
