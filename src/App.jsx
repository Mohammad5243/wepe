
import React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Discover from './pages/Discover.jsx';
import About from './pages/About.jsx';
import Auth from './pages/Auth.jsx';
import { ArrowRight } from 'lucide-react';

const API_URL = 'https://saffron-sage-backend-zeym.onrender.com';

export default function App() {
  const [saved, setSaved] = React.useState([]);
  const [savedOnly, setSavedOnly] = React.useState(false);
  const [user, setUser] = React.useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    fetch(`${API_URL}/api/auth/me`, {
      credentials: 'include'
    })
      .then(response => response.json())
      .then(data => {
  console.log('Logged in user:', data);
  setUser(data.success ? data.user : null);
})      .catch(() => setUser(null));
  }, [location.pathname]);

  const onSave = id => {
    setSaved(old =>
      old.includes(id) ? old.filter(v => v !== id) : [...old, id]
    );
  };

  const onSavedClick = () => {
    if (location.pathname !== '/') navigate('/');
    setSavedOnly(v => !v);
  };

  const onResetSaved = () => setSavedOnly(false);

  const onLogout = async () => {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
      setUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="app-shell">
      <Header
        savedCount={saved.length}
        savedOnly={savedOnly}
        onSavedClick={onSavedClick}
        onResetSaved={onResetSaved}
        user={user}
        onLogout={onLogout}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Discover
              saved={saved}
              savedOnly={savedOnly}
              onSave={onSave}
              onResetSaved={onResetSaved}
user={user}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Auth key="login" type="login" />} />
        <Route path="/register" element={<Auth key="register" type="register" />} />
        <Route
          path="*"
          element={
            <main className="container not-found">
              <h1>We couldn't find that page</h1>
              <a href="/">
                Back to the kitchen <ArrowRight size={18} />
              </a>
            </main>
          }
        />
      </Routes>

      <footer className="site-footer">
        <div className="container footer-layout">
          <div>
            <div className="footer-brand">Saffron <span>&</span> Sage</div>
            <p>Little rituals. Lovely meals. Every day.</p>
          </div>
          <div className="footer-right">
            <span>MADE WITH CARE, FOR EVERYDAY COOKING</span>
            <span>© 2026 SAFFRON & SAGE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
