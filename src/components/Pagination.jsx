import { useStore } from '../store/StoreContext.jsx';

export default function Pagination() {
  const { pagesCount, page, setPage } = useStore();

  const pages = [];
  for (let i = 1; i <= pagesCount; i++) pages.push(i);

  return (
    <div className="pagination">
      {pages.map((p) => (
        <button
          key={p}
          className={p === page ? 'active' : ''}
          onClick={() => setPage(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
