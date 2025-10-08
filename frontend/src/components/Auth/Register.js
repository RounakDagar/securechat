import React, { useState } from 'react';
import { generateKeyPair, getFingerprint, encryptPrivateKeyAES } from '../../services/crypto';
import { authAPI } from '../../services/api';

const Register = ({ onRegister, showStatus }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { publicKey, privateKey } = await generateKeyPair(username);
      const fingerprint = await getFingerprint(publicKey);

      // Encrypt private key with password
      const encryptedPrivateKey = await encryptPrivateKeyAES(privateKey, password);

      // Download encrypted private key as file
      const blob = new Blob([encryptedPrivateKey], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${username}-privatekey.asc`;
      a.click();
      URL.revokeObjectURL(url);

      // Send only publicKey and fingerprint to backend
      const res = await authAPI.register({ username, publicKey, fingerprint });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify({
        username,
        publicKey,
        fingerprint
      }));
      showStatus('Registration successful! Your encrypted private key file has been downloaded. Keep it safe.', 'success');
      onRegister({
        username,
        publicKey,
        fingerprint
      }, res.data.token);
    } catch (err) {
      showStatus('Registration failed: ' + (err.message || 'Unknown error'), 'error');
    }
    setLoading(false);
  };

  return (
    <form className="register-form" onSubmit={handleRegister}>
      <h2>Register</h2>
      <input
        type="text"
        placeholder="Username"
        required
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        required
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit" disabled={loading}>Register & Download Key</button>
    </form>
  );
};

export default Register;