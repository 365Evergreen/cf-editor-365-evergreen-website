import { NavLink, Outlet } from "react-router";
import styles from "~/routes/admin.module.css";

export default function AdminLayout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <a href="/" className={styles.backLink}>← View Site</a>
          <span className={styles.divider}>/</span>
          <span className={styles.brand}>Editor Admin</span>
        </div>
        <nav className={styles.nav}>
          <NavLink to="/admin" end className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/pages" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>
            Pages
          </NavLink>
          <NavLink to="/admin/posts" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>
            Posts
          </NavLink>
          <NavLink to="/admin/categories" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>
            Categories
          </NavLink>
          <NavLink to="/admin/tags" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>
            Tags
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
