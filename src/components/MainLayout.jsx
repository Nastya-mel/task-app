import { Outlet, NavLink } from 'react-router-dom';

export default function MainLayout() {
  return (
    <>
      <nav className="menu">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Задачи
        </NavLink>
        <NavLink to="/map" className={({ isActive }) => (isActive ? 'active' : '')}>
          Карта
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
          О проекте
        </NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  );
}
