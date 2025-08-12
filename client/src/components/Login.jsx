import React, { useState } from 'react';
import { register, login as apiLogin } from '../api';
import { useAuth } from '../context/AuthContext'; // Import useAuth hook

const Login = ({ setShowLogin }) => {
  const [state, setState] = useState('login'); // 'login' or 'register'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginUser } = useAuth(); // Get login function from context

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const payload =
        state === 'register'
          ? { username, email, password }
          : { email, password }; // Login with email

      const res = state === 'register' ? await register(payload) : await apiLogin(payload);
      
      const { user, access } = res.data;
      loginUser(user, access); // Update global state

      alert(`${state} successful`);
      setShowLogin(false);
    } catch (err) {
      alert(err.response?.data?.detail || err.response?.data?.email?.[0] || 'Error');
    }
  };

  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <form
        onClick={e => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="bg-white p-8 w-80 rounded shadow"
      >
        <h2 className="text-2xl text-center mb-4">
          {state === 'login' ? 'Login' : 'Sign Up'}
        </h2>

        {state === 'register' && (
          <>
            <label htmlFor="name">Username</label>
            <input
              id="name"
              name="name"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              className="mb-3 w-full border rounded px-2 py-1"
            />
          </>
        )}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="mb-3 w-full border rounded px-2 py-1"
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          name="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className="mb-4 w-full border rounded px-2 py-1"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
        >
          {state === 'register' ? 'Register' : 'Login'}
        </button>

        <p className="mt-2 text-center text-sm">
          {state === 'register' ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span
            className="text-blue-500 cursor-pointer underline"
            onClick={() => setState(state === 'login' ? 'register' : 'login')}
          >
            {state === 'login' ? 'Register' : 'Login'}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
