import React from 'react';
import { useSelector } from 'react-redux';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <div className="container py-5">
      <div className="card p-4 shadow-sm">
        <h3>Protected Dashboard</h3>
        <p className="mb-1"><strong>Name:</strong> {user?.fullName}</p>
        <p className="mb-0"><strong>Email:</strong> {user?.email}</p>
      </div>
    </div>
  );
};

export default Dashboard;