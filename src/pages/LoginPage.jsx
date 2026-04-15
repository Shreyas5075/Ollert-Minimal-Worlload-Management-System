import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import campusImg from '../assets/images/campus.png';
import './LoginPage.css';

/*
  Login screen.
  Left half shows the campus photo, right half has the form.
  Since we don't have a real auth backend yet, clicking login
  just routes to the appropriate dashboard based on which mode
  button is selected. The mode switcher is only here for the
  prototype demo — it'll be removed once LDAP integration is done.
*/
export default function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername]   = useState('');
  const [password, setPassword]   = useState('');
  const [loginMode, setLoginMode] = useState('standard');

  function handleLogin(e) {
    e.preventDefault();

    // TODO- actually validate creds once the API is ready
    if (loginMode === 'admin') {
      navigate('/admin/dashboard');
    } else {
      navigate('/user/dashboard');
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

              <button type="submit" className="login-btn" id="btn-login">
                Login
              </button>
            </form>

            {/* demo-only mode switcher — lets evaluator test both roles */}
            <div className="login-mode-switcher" id="login-mode-switcher">
              <span className="mode-label">Login as:</span>
              <div className="mode-toggle">
                <button
                  className={`mode-btn ${loginMode === 'standard' ? 'active' : ''}`}
                  onClick={() => setLoginMode('standard')}
                  id="btn-mode-standard"
                >
                  Standard User
                </button>
                <button
                  className={`mode-btn ${loginMode === 'admin' ? 'active' : ''}`}
                  onClick={() => setLoginMode('admin')}
                  id="btn-mode-admin"
                >
                  Admin User
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
