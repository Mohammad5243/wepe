import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, LockKeyhole, ChefHat } from 'lucide-react';

export default function Auth({ type }) {
  const [message, setMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const isRegister = type === 'register';
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');

    const form = new FormData(e.currentTarget);
    const name = form.get('name');
    const email = form.get('email');
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');

    if (isRegister && password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://saffron-sage-backend-zeym.onrender.com/api/auth/${isRegister ? 'register' : 'login'}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ name, email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      navigate('/');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="container auth-layout">
        <div className="auth-promo">
          <span className="section-kicker">WELCOME TO THE TABLE</span>
          <div className="auth-art">
            <img
              src="/photos/r02.jpg"
              onError={e => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/artwork/auth.svg";
              }}
              alt="Fresh grain and vegetable bowl"
            />
          </div>
          <h2>Something good is <em>cooking.</em></h2>
          <p>A little inspiration for every day of the week.</p>
        </div>

        <div className="auth-form-col">
          <Link className="back-link" to="/">
            <ArrowLeft size={16}/> Back to recipes
          </Link>

          <div className="auth-heading">
            <span className="auth-icon"><ChefHat size={23}/></span>
            <h1>{isRegister ? 'Join our kitchen' : 'Welcome back'}</h1>
            <p>
              {isRegister
                ? 'Create a space for your favorite meals'
                : 'Sign in to keep your recipes close'}
            </p>
          </div>

          <form className="auth-form" onSubmit={submit}>
            {isRegister && (
              <label>Your name
                <input name="name" type="text" placeholder="Your full name"
                  minLength="2" required autoComplete="name"/>
              </label>
            )}

            <label>Email address
              <input name="email" type="email" placeholder="you@example.com"
                required autoComplete="email"/>
            </label>

            <label>Password
              <input name="password" type="password"
                placeholder="Enter your password" minLength="6"
                required autoComplete={isRegister ? 'new-password' : 'current-password'}/>
            </label>

            {isRegister && (
              <label>Confirm password
                <input name="confirmPassword" type="password"
                  placeholder="Repeat your password" minLength="6"
                  required autoComplete="new-password"/>
              </label>
            )}

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'}
              <ArrowRight size={18}/>
            </button>

            {message && (
              <p className="prototype-message" role="status">
                <LockKeyhole size={17}/>{message}
              </p>
            )}
          </form>

          <p className="auth-switch">
            {isRegister ? 'Already have an account?' : 'New to Saffron & Sage?'}
            {' '}
            <Link to={isRegister ? '/login' : '/register'}
              onClick={() => setMessage('')}>
              {isRegister ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}