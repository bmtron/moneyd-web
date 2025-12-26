import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

import krabs from '/krabs.png';
import styles from './Login.module.css';

interface LocationState {
  from: {
    pathname: string;
  };
}

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  const from =
    location.state != null ? (location.state as LocationState).from.pathname || '/dashboard' : '';

  useEffect(() => {
    if (isAuthenticated) {
      void navigate('/dashboard', { replace: true });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const handleLogin = async () => {
      try {
        await login({ email, password });
        await navigate(from, { replace: true });
      } catch (err) {
        console.error(err);
        setError('Invalid email or password');
      }
    };

    void handleLogin();
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <div className={styles.logoContainer}>
          <img src={krabs} className={styles.logo} alt='I like money!' />
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <div>
              <label htmlFor='email' className='sr-only'>
                Email address
              </label>
              <input
                id='email'
                name='email'
                type='email'
                required
                className={styles.input}
                placeholder='Email address'
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            <div>
              <label htmlFor='password' className='sr-only'>
                Password
              </label>
              <input
                id='password'
                name='password'
                type='password'
                required
                className={styles.input}
                placeholder='Password'
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button type='submit' className={styles.button}>
            Sign in
          </button>
        </form>
        <button className={styles.button} onClick={() => void navigate('/register')}>
          Create an account
        </button>
      </div>
    </div>
  );
};

export default Login;
