import React from 'react';
import { useNavigate } from 'react-router-dom'; // Use 'react-router' if on v7
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../slice/authslice';

const Authentication = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <div className="container">
        <button
          type="button"
          className="navbar-brand fw-bold btn btn-link text-decoration-none p-0"
          onClick={() => navigate('/')}
        >
          Sneakers Limited
        </button>

        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={() => navigate('/dashboard')}
          >
            Dashboard
          </button>

          {isAuthenticated ? (
            <>
              <span className="text-white small mx-1">{user?.fullName}</span>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
              <button
                type="button"
                className="btn btn-success btn-sm"
                onClick={() => navigate('/register')}
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Authentication;
