import { NavLink, Outlet } from 'react-router';

import s from './AppLayout.module.css';

const navigationItems = [
  { label: 'Overview', path: '/', end: true },
  { label: 'Explore', path: '/explore' },
  { label: 'Activities', path: '/activities' },
  { label: 'Photography', path: '/photography' },
  { label: 'My Journal', path: '/journal' },
];

export function AppLayout() {
  return (
    <div className={s.appShell}>
      <aside className={s.sidebar}>
        <div className={s.brand}>
          <span className={s.brandIcon}>P</span>
          <span>Peak & Pixel</span>
        </div>

        <nav className={s.navigation}>
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                isActive ? `${s.navLink} ${s.active}` : s.navLink
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className={s.mainContent}>
        <Outlet />
      </main>
    </div>
  );
}
