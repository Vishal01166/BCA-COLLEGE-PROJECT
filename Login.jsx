import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { loginUser, closeModal, openModal } from '../slice/authslice';

const Login = () => {
  const dispatch = useDispatch();
  const { activeModal, loading, error, successMessage } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  if (activeModal !== 'login') return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim()) {
      setValidationError('Email aur password dono zaroori hain.');
      return;
    }

    const result = await dispatch(loginUser(formData));
    if (loginUser.fulfilled.match(result)) {
      setTimeout(() => {
        dispatch(closeModal());
        setFormData({ email: '', password: '' });
      }, 600);
    }
  };

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.55)' }} tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">Login</h5>
            <button type="button" className="btn-close" onClick={() => dispatch(closeModal())} />
          </div>
          <div className="modal-body p-4">
            {(error || validationError) && (
              <div className="alert alert-danger py-2">{validationError || error}</div>
            )}
            {successMessage && <div className="alert alert-success py-2">{successMessage}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text"><FaEnvelope /></span>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label">Password</label>
                <div className="input-group">
                  <span className="input-group-text"><FaLock /></span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="text-end mb-3">
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 text-decoration-none"
                  onClick={() => alert('Forgot Password flow backend se connect hoga.')}
                >
                  Forgot Password?
                </button>
              </div>

              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="text-center mt-3">
              <small className="text-muted">
                New user?{' '}
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none"
                  onClick={() => dispatch(openModal('register'))}
                >
                  Register here
                </button>
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;