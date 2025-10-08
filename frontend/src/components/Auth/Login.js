import React, { useState } from 'react';
import { authAPI } from '../../services/api';
import { decryptPrivateKeyAES } from '../../services/crypto';

const Login = ({ onLogin, showStatus, onShowRegister }) => {
  const [username, setUsername] = useState('');
  const [encryptedPrivateKey, setEncryptedPrivateKey] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => setEncryptedPrivateKey(evt.target.result);
    reader.readAsText(file);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login({ username });
      if (!encryptedPrivateKey) {
        showStatus('Please upload your encrypted private key file.', 'error');
        setLoading(false);
        return;
      }
      if (!password) {
        showStatus('Please enter your password to unlock your private key.', 'error');
        setLoading(false);
        return;
      }
      // Decrypt private key with password
      const decryptedPrivateKey = await decryptPrivateKeyAES(encryptedPrivateKey, password);

      // Pass decryptedPrivateKey only in memory
      onLogin({ username, privateKey: decryptedPrivateKey, publicKey: res.data.user.publicKey });
      showStatus('Login successful!', 'success');

      // After successful login
      localStorage.setItem('token', res.data.token);
    } catch (err) {
      showStatus('Login failed: ' + (err.message || 'Unknown error'), 'error');
    }
    setLoading(false);
  };

  return (
    <form className="login-form" onSubmit={handleLogin}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        required
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        type="file"
        accept=".asc,.pgp,.txt"
        required
        onChange={handleFileUpload}
      />
      <input
        type="password"
        placeholder="Password"
        required
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit" disabled={loading}>Login</button>
      <p>
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onShowRegister}
          style={{
            background: 'none',
            border: 'none',
            color: '#1976d2',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '1em'
          }}
        >
          Register
        </button>
      </p>
    </form>
  );
};

export default Login;