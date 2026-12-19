
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Bookmark, Menu, X, Leaf } from 'lucide-react';

export default function Header({
  savedCount,
  onSavedClick,
  savedOnly,
  onResetSaved,
  user,
  onLogout
}) {
  const [isOpen, setOpen] = React.useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link
          to="/"
          className="wordmark"
          onClick={() => {
            close();
            onResetSaved();
          }}
          aria-label="Saffron and Sage home"
        >
          <span className="brand-icon"><Leaf size={20} strokeWidth={2} /></span>
          <span>Saffron <span className="amp">&</span> Sage</span>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setOpen(v => !v)}
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav
          className={'primary-nav ' + (isOpen ? 'nav-open' : '')}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={() => {
            close();
            onResetSaved();
          }}>
            Explore recipes
          </NavLink>

          <NavLink to="/about" onClick={close}>Our story</NavLink>

          <button
            type="button"
            className={'save-nav ' + (savedOnly ? 'saved-nav-active' : '')}
            onClick={() => {
              onSavedClick();
              close();
            }}
          >
            <Bookmark size={17} fill={savedOnly ? 'currentColor' : 'none'} />
            Saved <span className="save-number">{savedCount}</span>
          </button>

          {user ? (
            <>
              <span className="signin-link">Hi, {user.name}</span>
              <button
                type="button"
                className="join-btn"
                onClick={() => {
                  close();
                  onLogout();
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="signin-link" onClick={close}>
                Sign in
              </Link>
              <Link to="/register" className="join-btn" onClick={close}>
                Join the table <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

