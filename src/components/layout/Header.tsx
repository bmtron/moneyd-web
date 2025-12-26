import { useAuth } from '../../context/AuthContext';

import styles from './Header.module.css';

export const Header = () => {
  const { logout, user } = useAuth();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logoContainer}>
          <img src='/krabs.png' className={styles.logo} alt='Logo' />
        </div>

        <div className={styles.navLinks}>
          <a href='/' className={styles.navLink}>
            Home
          </a>
          <a href='#' className={styles.navLink}>
            Analysis
          </a>
        </div>

        <div className={styles.actions}>
          {user && <span className={styles.userInfo}>{user.username}</span>}
          <button
            className={styles.logoutButton}
            onClick={() => {
              logout();
            }}
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
};
