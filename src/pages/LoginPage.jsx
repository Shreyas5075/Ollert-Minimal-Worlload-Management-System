import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import campusImg from '../assets/images/campus.png';
import './LoginPage.css';
import { useAuth } from '../context/AuthContext';

/*
  Login screen.
  Left half shows the campus photo, right half has the form.
  Uses AuthContext to hit the backend /auth/login.
*/
export default function LoginPage() {
  const navigate = useNavigate();
  const { login, user } = useAuth();

  const [username, setUsername]   = useState('');
  const [password, setPassword]   = useState('');
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);

  useEffect(() => {
    if (user) {
      if (user.is_admin) {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/user/dashboard', { replace: true });
      }
    }
  }, [user, navigate]);

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Use email (username) and password
      await login(username, password);
      // Navigation is handled by useEffect when user changes
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page" id="login-page">
      <Navbar subtitle="Login" />

      <div className="login-body">
        {/* campus photo — supplied by uni marketing */}
        <div className="login-image-section">
          <img
            src={campusImg}
            alt="University campus students"
            className="login-campus-photo"
          />
          <div className="login-image-overlay" />
        </div>

        <div className="login-form-section">
          <div className="login-form-wrapper">
            <h2 className="login-heading">The University of Liverpool Network</h2>

            <form onSubmit={handleLogin} className="login-form" id="login-form">
              <div className="login-field">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="login-input"
                  id="input-username"
                />
              </div>

              <div className="login-field">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="login-input"
                  id="input-password"
                />
              </div>

              <button type="submit" className="login-btn" id="btn-login" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
              {error && <div className="login-error-message" style={{ color: 'red', marginTop: '1rem' }}>{error}</div>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
