import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { openModal } from './slice/authslice';

const Home = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <div className="container py-5 text-center">
      <h1 className="fw-bold">Sneakers Limited Edition</h1>
      <p className="text-muted">
        {isAuthenticated ? `Welcome ${user?.fullName}` : "Login or Register karke continue karein."}

      </p>
      {!isAuthenticated && (
        <div className="d-flex justify-content-center gap-2 mt-3">
          <button className="btn btn-primary" onClick={() => dispatch(openModal('login'))}>Login</button>
          <button className="btn btn-outline-success" onClick={() => dispatch(openModal('register'))}>Register</button>
        </div>
      )}
    </div>
  );
};

export default Home;