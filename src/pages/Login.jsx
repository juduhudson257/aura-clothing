import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setUserInfo } from '../store';
import { ADMIN_CREDENTIALS } from '../config';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setUserInfo({ username, role: 'admin' });
      navigate('/admin');
    } else if (username && password) {
      setUserInfo({ username, role: 'user' });
      navigate('/');
    } else {
      setError('Please enter valid credentials');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '4rem' }}>
      <h2 className="section-title" style={{ fontSize: '2rem' }}>Login</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column' }}>
        {error && <p className="error-msg">{error}</p>}
        <input 
          type="text" 
          placeholder="Username" 
          className="input-field"
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="input-field"
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button type="submit" className="capsule-btn mt-4" style={{ width: '100%' }}>Login / Sign Up</button>
      </form>
    </div>
  );
}
