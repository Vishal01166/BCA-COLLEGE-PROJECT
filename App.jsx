import { Routes, Route, Navigate } from 'react-router-dom'; 
import Authentication from './components/Authentication';
import Login from './components/Login';
import Register from './components/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './Home';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <>
      {/* Global Modals & Navbar/Auth Header */}
      <Authentication />
      

      {/* App Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        {/* Redirect any unknown route back to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
