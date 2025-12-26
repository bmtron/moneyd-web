import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

import krabs from '/krabs.png';
import styles from './Register.module.css';

interface RegisterForm {
  username: string;
  email: string;
  password: string;
}

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const { register } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const handleRegister = async () => {
      try {
        await register({ username, email, password });
        void navigate('/login', { replace: true });
      } catch (err) {
        console.error(err);
        setError('Registration failed. Please try again.');
      }
    };

    void handleRegister();
  };

  return (
    <div className={styles.container}>
      <div className={styles.registerBox}>
        <div className={styles.logoContainer}>
          <img src={krabs} className={styles.logo} alt='I like money!' />
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <div>
              <label htmlFor='username' className='sr-only'>
                Username
              </label>
              <input
                id='username'
                name='username'
                type='text'
                required
                className={styles.input}
                placeholder='Username'
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                }}
              />
            </div>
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
            Register
          </button>
        </form>
        <button className={styles.button} onClick={() => void navigate('/login')}>
          Back to login
        </button>
      </div>
    </div>
  );
};

export default Register;
