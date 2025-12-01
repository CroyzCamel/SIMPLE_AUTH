import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { userAuth } from '../context/AuthContext';
import '../App.css'; 

function Layout() {
  const { isLoggedIn, user, logout } = userAuth();

  return (
    <div>
      <nav className="navbar-auth"> 
        <Link to="/" className="nav-logo">App de Segurança 🔒</Link>
        
        <div className="nav-actions">
          
          {isLoggedIn ? (
            <>
              <span className="user-greeting">Olá, {user}</span>
              <Link to="/dashboard" className="nav-btn-dashboard">Dashboard</Link>
              <button onClick={logout} className="logout-btn">Sair</button>
            </>
          ) : (
            <Link to="/login" className="login-btn">Fazer Login</Link>
          )}
        </div>
      </nav>

      <main className="container-auth">
        <Outlet /> 
      </main>
    </div>
  );
}
export default Layout;